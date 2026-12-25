'use strict';
/* Long video: "Gaadiyon ke naam aur awaaz" — sixteen vehicle names and their real sounds in Hindi and English for kids
   (2-6), every scene drawn here for engine/long.js; the per-scene data (name, curiosity style, photos and camera moves,
   clips, the sound's length and loudness envelope) is SCENES in episodes/vehicles.py, arriving as TL.spec.
   Look: real Wikimedia Commons photos and short real clips with gentle camera moves, over a soft morning sky with a
   road strip along the bottom; names on a road-sign board that drops in on two posts (green for the road round, blue
   for the helpers, purple for rail, water and sky); a traffic-light countdown. Clean bold words (Baloo 2 ExtraBold,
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
    await document.fonts.load('800 60px B2', 'गाड़ी'); await document.fonts.load('900 60px Poppins', 'गा');
    return ok && document.fonts.check('800 60px B2', 'गा');
  };
})();

const VC = (() => {
  const INK = '#1F2430', ASPH = '#2E333B', YEL = '#FFC72C', RED = '#E53935', GRN = '#2EBD59', SKY = '#3FA9F5';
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
  // the game timing of a sound scene: sound start, countdown start, reveal (scene seconds); tm = [S1_GAP, CD_GAP, COUNT, REV_LEAD]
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

  // ------------------------------------------------------------------ background: a soft morning sky, clouds, a road
  function sky() {
    if (CACHE.sky) return CACHE.sky;
    const c = LK.mk(W, H), g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, '#BFE6FF'); gr.addColorStop(0.55, '#E9F7FF'); gr.addColorStop(0.82, '#F3FAEC'); gr.addColorStop(1, '#E4F2D6');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    const sg = g.createRadialGradient(1650, 120, 10, 1650, 120, 520);     // the morning sun, very soft
    sg.addColorStop(0, 'rgba(255,240,190,0.85)'); sg.addColorStop(1, 'rgba(255,240,190,0)');
    g.fillStyle = sg; g.fillRect(0, 0, W, H);
    // far hills, pale
    g.fillStyle = 'rgba(120,170,120,0.18)'; g.beginPath(); g.moveTo(0, 905);
    for (let x = 0; x <= W; x += 40) g.lineTo(x, 860 - 38 * Math.sin(x / 260) - 22 * Math.sin(x / 97 + 1));
    g.lineTo(W, 905); g.closePath(); g.fill();
    return (CACHE.sky = c);
  }
  function cloud(x, y, s, a) {
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#FFFFFF';
    for (const [dx, dy, r] of [[-60, 10, 46], [-10, -14, 62], [52, 4, 50], [96, 18, 34], [-104, 22, 30]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, TAU); ctx.fill(); }
    ctx.fillRect(x - 104 * s, y + 10 * s, 200 * s, 42 * s);
    ctx.restore();
  }
  // the road strip at the bottom (under the captions): asphalt, a white edge line, yellow dashes moving
  function road(t, o = {}) {
    const y0 = o.y ?? 905, sp2 = o.speed ?? 260;
    ctx.fillStyle = ASPH; ctx.fillRect(0, y0, W, H - y0);
    ctx.fillStyle = '#5B6270'; ctx.fillRect(0, y0, W, 6);
    ctx.fillStyle = '#F4F4F0'; ctx.fillRect(0, y0 + 12, W, 6);
    const dash = 150, off = -((t * sp2) % (dash * 2));
    ctx.fillStyle = YEL;
    for (let x = off; x < W; x += dash * 2) ctx.fillRect(x, y0 + 86, dash, 12);
  }
  function bg(t, o = {}) {
    ctx.drawImage(sky(), 0, 0);
    const R = rng(o.seed || 7);
    for (let i = 0; i < 5; i++) {
      const s = 0.7 + 0.6 * R(), v = 10 + 14 * R(), x = ((R() * (W + 500) + t * v) % (W + 500)) - 250, y = 90 + R() * 260;
      cloud(x, y, s, 0.75);
    }
    if (o.tint) LK.glow(o.tx ?? 1530, o.ty ?? 470, o.tr ?? 640, o.tint, o.ta ?? 0.13);
    road(t, o);
  }

  // ------------------------------------------------------------------ text and shapes
  function sticker(str, x, y, font, col, o = {}) {
    const lw = o.lw || 26;
    ctx.save(); ctx.globalAlpha *= o.alpha ?? 1; ctx.font = font; ctx.letterSpacing = o.ls || '0px';
    ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(20,30,50,0.3)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
    ctx.strokeStyle = o.ink || INK; ctx.lineWidth = lw; ctx.strokeText(str, x, y);
    ctx.shadowColor = 'transparent';
    if (o.rim !== false) { ctx.strokeStyle = o.rim || '#FFFFFF'; ctx.lineWidth = lw * 0.45; ctx.strokeText(str, x, y); }
    ctx.fillStyle = col; ctx.fillText(str, x, y);
    ctx.restore();
  }
  // the largest font size (<= px) at which str is at most maxW wide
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
    ctx.fillStyle = 'rgba(20,30,50,0.25)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 5, -h / 2 + 8, w, h, o.sq ? 14 : h / 2); ctx.fill();
    ctx.fillStyle = o.bg || '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, o.sq ? 14 : h / 2); ctx.fill();
    if (o.line) { ctx.strokeStyle = o.line; ctx.lineWidth = o.lw || 5; ctx.stroke(); }
    text(str, 0, size * (o.base ?? 0.06), { font: f, fill: o.fg || INK, ls: o.ls });
    ctx.restore();
    return k;
  }
  function burst(x, y, u, a, r0, col) {
    const v = u - a; if (v < 0 || v > 0.75) return;
    const R = rng(Math.round(x * 3 + y)), f = v / 0.75, cols = [YEL, RED, GRN, SKY, '#FFFFFF', col];
    ctx.save(); ctx.globalAlpha *= 1 - f * f;
    for (let i = 0; i < 18; i++) {
      const an = (i / 18) * TAU + R() * 0.3, d = r0 + (90 + 130 * R()) * easeOut(f), s = 9 + 10 * R();
      const px = x + Math.cos(an) * d * 1.25, py = y + Math.sin(an) * d;
      ctx.save(); ctx.translate(px, py); ctx.rotate(an + v * 5);
      ctx.fillStyle = cols[i % cols.length]; ctx.strokeStyle = INK; ctx.lineWidth = 2;
      if (i % 2) { ctx.beginPath(); ctx.arc(0, 0, s * 0.6, 0, TAU); ctx.fill(); ctx.stroke(); } else { ctx.beginPath(); ctx.roundRect(-s, -s * 0.4, 2 * s, s * 0.8, 3); ctx.fill(); ctx.stroke(); }
      ctx.restore();
    }
    ctx.restore();
  }
  function confetti(v) {
    if (v < 0 || v > 4) return;
    const R = rng(4242), cols = [YEL, RED, GRN, SKY, '#FFFFFF', '#6A3FB5'];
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
  // a round yellow "?" badge
  function qmark(x, y, r, k = 1, col = YEL) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(20,30,50,0.28)'; ctx.beginPath(); ctx.arc(5, 9, r, 0, TAU); ctx.fill();
    circle(0, 0, r, col, INK, Math.max(6, r * 0.08));
    text('?', 0, r * 0.06, { font: P(Math.round(r * 1.4)), fill: INK });
    ctx.restore();
  }
  // a warning-triangle road sign with "!"
  function warn(x, y, s, k = 1) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    ctx.fillStyle = '#9AA3AE'; ctx.fillRect(-9, 40, 18, 230);
    ctx.fillStyle = 'rgba(20,30,50,0.25)'; ctx.beginPath(); ctx.moveTo(6, -122); ctx.lineTo(146, 118); ctx.lineTo(-134, 118); ctx.closePath(); ctx.fill();
    ctx.lineJoin = 'round';
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = RED; ctx.lineWidth = 30;
    ctx.beginPath(); ctx.moveTo(0, -126); ctx.lineTo(136, 108); ctx.lineTo(-136, 108); ctx.closePath(); ctx.stroke(); ctx.fill();
    text('!', 0, 22, { font: P(150), fill: INK });
    ctx.restore();
  }

  // ------------------------------------------------------------------ the road sign with the name (drops in on posts)
  // x, y = board centre; k = 0..1 drop; dev big, sub = "Roman · English"
  function sign(x, y, w, h, col, dev, sub, k, o = {}) {
    if (k <= 0.001) return;
    const dy = -720 * (1 - easeOutBack(k)), sw = o.swing ?? 0;
    ctx.save(); ctx.translate(x, y + dy); ctx.rotate(sw);
    const postY = o.postTo ?? 880;
    for (const px of [-w * 0.3, w * 0.3]) {                   // two grey posts
      ctx.fillStyle = '#8B95A1'; ctx.fillRect(px - 11, h / 2 - 10, 22, postY - y - h / 2 + 10);
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(px - 7, h / 2 - 10, 5, postY - y - h / 2 + 10);
    }
    ctx.fillStyle = 'rgba(20,30,50,0.28)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 8, -h / 2 + 14, w, h, 26); ctx.fill();
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 26); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 16); ctx.stroke();
    for (const [bx, by] of [[-w / 2 + 34, -h / 2 + 34], [w / 2 - 34, -h / 2 + 34], [-w / 2 + 34, h / 2 - 34], [w / 2 - 34, h / 2 - 34]]) circle(bx, by, 6, 'rgba(255,255,255,0.75)');
    const tk = o.textk ?? 1;
    if (tk > 0.01) {
      ctx.save(); ctx.globalAlpha *= tk;
      fit(dev, 0, -h * 0.12, Math.round(h * 0.38), '#FFFFFF', w - 110, { lwk: 0.1, ink: 'rgba(0,0,0,0.35)', rim: false });
      if (sub) {
        let fs = Math.round(h * 0.15); while (textW(sub, F(fs)) > w - 90 && fs > 20) fs -= 2;
        text(sub, 0, h * 0.27, { font: F(fs), fill: '#FFFFFF', alpha: 0.97 });
      }
      ctx.restore();
    }
    ctx.restore();
  }
  const subOf = (name) => (name[1].toLowerCase() === name[2].toLowerCase() ? name[1] : `${name[1]}  ·  ${name[2]}`);

  // ------------------------------------------------------------------ the traffic-light countdown
  // left: seconds left (count .. 0); count: 2.1 (vehicles) or 3 (game, quiz); shows 3 (red), 2 (amber), 1 (green)
  function signal(x, y, s, left, count, k = 1) {
    if (k <= 0.01) return;
    const step = count / 3, n = Math.max(1, Math.min(3, Math.ceil(left / step - 1e-6))), lit = 3 - n;
    const bt = 1 + 0.16 * Math.exp(-(((count - left) % step) / step) * 6);
    ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    ctx.fillStyle = '#6E7783'; ctx.fillRect(-12, 230, 24, 300);
    ctx.fillStyle = 'rgba(20,30,50,0.3)'; ctx.beginPath(); ctx.roundRect(-95 + 8, -245 + 12, 190, 490, 40); ctx.fill();
    ctx.fillStyle = '#23272E'; ctx.beginPath(); ctx.roundRect(-95, -245, 190, 490, 40); ctx.fill();
    ctx.strokeStyle = YEL; ctx.lineWidth = 8; ctx.stroke();
    const cols = [['#FF3B30', '#4A1E1E'], ['#FFB300', '#4A3A12'], ['#22D35C', '#173A22']];
    for (let i = 0; i < 3; i++) {
      const ly = -152 + i * 152, on = i === lit;
      ctx.fillStyle = '#15181D'; ctx.beginPath(); ctx.arc(0, ly - 6, 70, Math.PI, TAU); ctx.fill();   // the visor
      if (on) LK.glow(0, ly, 170, cols[i][0], 0.55);
      circle(0, ly, 62, on ? cols[i][0] : cols[i][1], '#0E1013', 6);
      if (on) {
        ctx.save(); ctx.translate(0, ly); ctx.scale(bt, bt);
        text(String(n), 0, 6, { font: P(86), fill: '#FFFFFF', stroke: 'rgba(0,0,0,0.35)', lw: 8 });
        ctx.restore();
      }
    }
    ctx.restore();
  }

  // ------------------------------------------------------------------ "suno": a speaker with sound bars
  function speaker(x, y, s, lvl, t, k = 1, o = {}) {
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    ctx.fillStyle = 'rgba(20,30,50,0.25)'; ctx.beginPath(); ctx.arc(8, 12, 150, 0, TAU); ctx.fill();
    circle(0, 0, 150, o.bg || '#FFFFFF', INK, 9);
    ctx.fillStyle = INK; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-78, -30); ctx.lineTo(-40, -30); ctx.lineTo(8, -74); ctx.lineTo(8, 74); ctx.lineTo(-40, 30); ctx.lineTo(-78, 30); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = o.wave || RED; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const a = clamp(lvl * 3 - i * 0.7 + 0.15), r = 38 + i * 30 + 6 * lvl;
      ctx.globalAlpha = 0.25 + 0.75 * a; ctx.lineWidth = 13;
      ctx.beginPath(); ctx.arc(22, 0, r, -0.85, 0.85); ctx.stroke();
    }
    ctx.restore();
  }
  function bars(x, y, w, h, env, ts, t, k = 1, col = RED) {
    if (k <= 0.01) return;
    const n = 23, bw = w / n;
    ctx.save(); ctx.globalAlpha *= k;
    for (let j = 0; j < n; j++) {
      const idx = Math.floor((ts - Math.abs(j - (n - 1) / 2) * 0.025) * 30);
      const e = env && idx >= 0 && idx < env.length ? env[idx] : 0;
      const shape = 1 - Math.pow(Math.abs(j - (n - 1) / 2) / ((n - 1) / 2), 2) * 0.6;
      const bh = Math.max(10, h * e * shape * (0.75 + 0.25 * Math.sin(j * 1.9 + t * 11)));
      ctx.fillStyle = j % 2 ? col : INK;
      ctx.beginPath(); ctx.roundRect(x - w / 2 + j * bw + bw * 0.18, y - bh / 2, bw * 0.64, bh, bw * 0.32); ctx.fill();
    }
    ctx.restore();
  }
  // level of a clip's envelope at clip time ts (0 outside the clip)
  const level = (env, ts) => { const i = Math.floor(ts * 30); return env && i >= 0 && i < env.length ? env[i] : 0; };

  // ------------------------------------------------------------------ photos
  function pane(key, box, cam, o = {}) {
    const [x, y, w, h] = box, r = o.r ?? 26;
    ctx.save();
    ctx.translate(x + w / 2 + (o.dx || 0), y + h / 2 + (o.dy || 0)); ctx.rotate(o.rot || 0);
    ctx.scale(o.sc ?? 1, o.sc ?? 1); ctx.translate(-w / 2, -h / 2);
    if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.fillStyle = 'rgba(20,30,50,0.25)'; ctx.beginPath(); ctx.roundRect(10, 18, w, h, r); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-12, -12, w + 24, h + 24, r + 10); ctx.fill();
    ctx.strokeStyle = o.ring || 'rgba(31,36,48,0.18)'; ctx.lineWidth = o.ring ? 8 : 3; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, w, h, r); ctx.clip();
    let v = null;
    if (!IMG[key]) { ctx.fillStyle = '#C9D3DF'; ctx.fillRect(0, 0, w, h); text(key || '?', w / 2, h / 2, { font: P(30), fill: INK }); }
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
    ctx.fillStyle = 'rgba(20,30,50,0.25)'; ctx.beginPath(); ctx.arc(5, 9, r + 9, 0, TAU); ctx.fill();
    circle(0, 0, r + 9, '#FFFFFF');
    if (IMG[key]) {
      ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.clip();
      photo(key, cam[0], cam[1], cam[2], [-r, -r, 2 * r, 2 * r], { filter: o.filter || 'saturate(1.1)' });
      ctx.restore();
    } else circle(0, 0, r, '#C9D3DF');
    if (o.ring) circle(0, 0, r + 4, null, o.ring, o.lw || 7);
    ctx.restore();
  }
  // the picture of a vehicle at scene time u: a still photo, or a frame of its real clip (played from clipAt)
  function heroKey(p, u, clipAt) {
    if (p.clip) return clipKey(p.clip, u - clipAt + (p.clip.from || 0));
    return p.hero;
  }

  // ------------------------------------------------------------------ the hidden picture (four curiosity styles)
  // p: vehicle spec; tq: seconds of the curiosity beat (keeps running); r: reveal 0..1; key: picture now
  function hidden(p, box, cam, tq, r, key, o = {}) {
    const st = p.style;
    if (st === 'blur') {
      const b = lerp(lerp(34, 22, clamp(tq / 5)), 0, ease(r));
      return pane(key, box, cam, { filter: b > 0.3 ? `blur(${b.toFixed(1)}px) saturate(1.2)` : null, sc: o.sc, ring: o.ring, over: o.over });
    }
    if (st === 'shadow') {
      // a real shadow photo (cycle) or a silhouette photo (aeroplane), else a dark shape made from the photo itself
      return pane(key, box, cam, {
        sc: o.sc, ring: o.ring,
        over: (w, h) => {
          const a = 1 - ease(clamp(r * 1.4));
          if (a > 0.01) {
            if (p.cq && IMG[p.cq]) photo(p.cq, p.camc[0], p.camc[1], p.camc[2] + 0.03 * Math.sin(tq * 0.8), [0, 0, w, h], { alpha: a, filter: 'saturate(0.85) contrast(1.05)' });
            else if (IMG[key]) photo(key, cam[0], cam[1], cam[2], [0, 0, w, h], { alpha: a, filter: 'grayscale(1) contrast(7) brightness(1.25)' });
          }
          if (o.over) o.over(w, h);
        },
      });
    }
    return pane(key, box, cam, {
      sc: o.sc, ring: o.ring,
      over: (w, h) => {
        if (st === 'torch') {
          const k = 1 - ease(clamp(r * 1.25));
          if (k > 0.01) {
            const bx = lerp(w * (0.5 + 0.3 * Math.sin(tq * 0.75 + 0.3)), w / 2, ease(r)), by = lerp(h * (0.5 + 0.22 * Math.sin(tq * 1.25 + 1.1)), h / 2, ease(r));
            const rr = lerp(165 + 10 * Math.sin(tq * 3), Math.hypot(w, h), ease(r));
            const g = ctx.createRadialGradient(bx, by, rr * 0.62, bx, by, rr);
            g.addColorStop(0, 'rgba(6,10,22,0)'); g.addColorStop(1, `rgba(6,10,22,${0.965 * k})`);
            ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
            const g2 = ctx.createRadialGradient(bx, by, 0, bx, by, rr * 0.75);       // a warm torch tint
            g2.addColorStop(0, `rgba(255,236,170,${0.16 * k})`); g2.addColorStop(1, 'rgba(255,236,170,0)');
            ctx.fillStyle = g2; ctx.fillRect(0, 0, w, h);
          }
        } else if (st === 'part') {
          const k = 1 - ease(clamp(r * 1.6));
          if (k > 0.01) {                                    // viewfinder corners
            ctx.save(); ctx.globalAlpha *= k; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 12; ctx.lineCap = 'round';
            ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 12;
            const m = 46, l = 90;
            for (const [cx, cy, sx, sy] of [[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]]) {
              ctx.beginPath(); ctx.moveTo(cx, cy + sy * l); ctx.lineTo(cx, cy); ctx.lineTo(cx + sx * l, cy); ctx.stroke();
            }
            ctx.restore();
          }
        }
        if (o.over) o.over(w, h);
      },
    });
  }

  // ------------------------------------------------------------------ one vehicle: curiosity, sound, countdown, reveal, fact
  const PBOX = [90, 150, 1060, 650];
  const RX = 1530;
  function vehicle(k, u, sc, t) {
    const p = sp(k), d = LK.dur(sc), g = game(k, p.tm, p.snd !== false), fa = cue(k, 'line3');
    const r = clamp((u - g.rev) / 0.6), shown = u > g.rev;
    bg(t, { seed: 30 + p.n, tint: shown ? p.col : null, ta: 0.1 });
    // the picture
    const camq = camAt(p.camq, u, Math.max(1, g.rev)), camf = camAt(p.camf, Math.max(0, u - g.rev - 0.6), Math.max(1, d - g.rev));
    const cam = shown ? lerp3(camAt(p.camq, g.rev, Math.max(1, g.rev)), camf, ease(clamp((u - g.rev) / 0.8))) : camq;
    const key = p.clip ? (shown ? heroKey(p, u, g.rev) : clipKey(p.clip, (p.clip.still ?? 0) / p.clip.fps)) : p.hero;
    const q = easeOutBack(u / 0.5);
    const flash = (w, h) => { if (u > g.rev && u < g.rev + 0.35) { ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - (u - g.rev) / 0.35)})`; ctx.fillRect(0, 0, w, h); } };
    hidden(p, PBOX, cam, u, r, key, { sc: 0.75 + 0.25 * q, ring: shown ? p.col : null, over: flash });
    // the "?" on the picture until the reveal
    const qk = LK.pop(u, 0.25, 0.45) * (1 - ease(clamp((u - g.rev) / 0.25)));
    qmark(PBOX[0] + PBOX[2] - 40, PBOX[1] + 40 + 10 * Math.sin(t * 2.4), 92, qk);
    // GAADI n/16
    pill(`GAADI ${p.n}/16`, RX, 92, u, 0.15, { size: 36, font: P, bg: p.col, fg: '#FFFFFF', line: '#FFFFFF', lw: 5 });
    // right column: SUNO + speaker (until the countdown), the traffic light, then the sign and the fact
    const pre = 1 - ease(clamp((u - (g.c0 - 0.25)) / 0.25));
    if (pre > 0.01 && p.snd !== false) {
      const sk = LK.pop(u, 0.2, 0.45) * pre, ts = u - g.ts, lv = level(p.env, ts);
      pill('SUNO!', RX, 225, u, 0.3, { size: 58, font: P, bg: RED, fg: '#FFFFFF', line: '#FFFFFF', lw: 6, rot: -0.03 });
      speaker(RX, 470 + 6 * Math.sin(t * 2), 1.15, lv, t, sk);
      bars(RX, 700, 520, 120, p.env, ts, t, sk * (ts > -0.2 && ts < p.d + 0.3 ? 1 : 0.35));
    } else if (pre > 0.01) {
      pill('DEKHO!', RX, 225, u, 0.3, { size: 58, font: P, bg: SKY, fg: '#FFFFFF', line: '#FFFFFF', lw: 6, rot: -0.03 });
      qmark(RX, 480 + 8 * Math.sin(t * 2), 150, LK.pop(u, 0.35, 0.45) * pre);
    }
    if (u > g.c0 - 0.25 && u < g.rev + 0.35) {
      const a = ease(clamp((u - g.c0 + 0.25) / 0.25)) * (1 - ease(clamp((u - g.rev) / 0.35)));
      signal(RX, 470, 1.0, clamp(g.rev - u, 0, g.count), g.count, a);
    }
    if (shown) {
      const sk = clamp((u - g.rev - 0.05) / 0.55), sw = 0.03 * Math.sin((u - g.rev) * 7) * Math.exp(-(u - g.rev) * 2.5);
      sign(RX, 430, 680, 330, p.col, p.name[0], subOf(p.name), sk, { swing: sw });
      burst(RX, 300, u, g.rev + 0.45, 220, p.col);
      const fk = LK.pop(u, fa - 0.1, 0.45);
      if (fk > 0.01) {
        ctx.save(); ctx.translate(RX, 760); ctx.scale(fk, fk);
        const s1 = p.tag[0], s2 = p.tag[1], w = Math.max(textW(s1, F(50)), textW(s2, P(34), '1px')) + 110, h = 150;
        ctx.fillStyle = 'rgba(20,30,50,0.25)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 10, w, h, 30); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.fill();
        ctx.strokeStyle = YEL; ctx.lineWidth = 8; ctx.stroke();
        text(s1, 0, -22, { font: F(50), fill: INK });
        text(s2.toUpperCase(), 0, 38, { font: P(34), fill: p.col, ls: '1px' });
        ctx.restore();
      }
    }
  }

  return { INK, ASPH, YEL, RED, GRN, SKY, F, P, sp, cue, lineEnd, game, clipKey, bg, road, cloud, sticker, fitPx, fit, pill, burst, confetti,
    star, thumb, qmark, warn, sign, subOf, signal, speaker, bars, level, pane, camAt, lerp3, discPhoto, heroKey, hidden, vehicle, PBOX, RX };
})();

// ======================================================================= hook: a real train passing, its real horn, the promise
S.hook = (u, sc, t) => {
  const p = LK.spec('hook'), d = LK.dur(sc);
  const key = VC.clipKey(p.clip, u);
  const z = 1.04 + 0.06 * ease(u / Math.max(1, d));
  if (IMG[key]) photo(key, 0.5, 0.5, z, [0, 0, W, H], { filter: 'saturate(1.15) contrast(1.05)' }); else { ctx.fillStyle = '#556'; ctx.fillRect(0, 0, W, H); }
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(10,20,40,0.35)'); g.addColorStop(0.45, 'rgba(10,20,40,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // the horn: a speaker badge while it sounds
  const hs = p.at, he = p.at + p.d;
  if (u < he + 0.6) VC.speaker(230, 660, 0.75, VC.level(p.env, u - hs), t, LK.pop(u, 0.15, 0.4) * (1 - ease((u - he - 0.2) / 0.4)), { wave: VC.YEL });
  const ga = hs + 0.35, qz = VC.cue('hook', 'quiz') - 0.15, pa = VC.cue('hook', 'pehchaan') - 0.15;   // the sticker comes with the horn
  const k = LK.pop(u, ga, 0.45);
  if (k > 0.01) { ctx.save(); ctx.translate(W / 2, 300 + 8 * Math.sin(t * 2)); ctx.scale(k, k); ctx.rotate(-0.035); VC.sticker('GAADIYAN HI GAADIYAN!', 0, 0, VC.P(VC.fitPx('GAADIYAN HI GAADIYAN!', VC.P, 132, 1560)), VC.YEL, { lw: 30 }); ctx.restore(); }
  const pk = VC.pill('END MEIN MAZEDAAR QUIZ!', W / 2, 520, u, qz, { size: 66, font: VC.P, bg: VC.RED, fg: '#FFFFFF', line: '#FFFFFF', lw: 8, rot: 0.02 });
  if (pk) { VC.qmark(W / 2 - 580, 512, 66, pk); VC.qmark(W / 2 + 580, 512, 66, pk, '#7CF2D8'); }
  VC.pill('KITNI GAADIYAN PEHCHAANOGE?', W / 2, 690, u, pa, { size: 52, font: VC.P, bg: '#FFFFFF', fg: VC.INK, line: VC.GRN, lw: 8, rot: -0.015 });
};

// ======================================================================= title: gaadiyon ke naam aur awaaz, a convoy of photos
S.title = (u, sc, t) => {
  const p = LK.spec('title'), c = (w, n = 0) => VC.cue('title', w, n);
  VC.bg(t, { seed: 3, tint: VC.YEL, tx: W / 2, ty: 300, tr: 820, ta: 0.12, speed: 420 });
  const k = LK.pop(u, 0.2, 0.5);
  ctx.save(); ctx.translate(W / 2, 250); ctx.scale(k, k); ctx.rotate(-0.02);
  VC.fit('गाड़ियों के नाम और आवाज', 0, 0, 150, '#FFFFFF', 1650, { lwk: 0.17, ink: VC.INK });
  ctx.restore();
  const k2 = LK.pop(u, 0.5, 0.45);
  ctx.save(); ctx.translate(W / 2, 395); ctx.scale(k2, k2); VC.sticker('GAADIYON KE NAAM AUR AWAAZ', 0, 0, VC.P(70), VC.YEL, { lw: 18, ls: '2px' }); ctx.restore();
  VC.pill('HINDI  +  ENGLISH', W / 2, 505, u, c('hindi') - 0.15, { size: 46, font: VC.P, bg: VC.INK, fg: '#FFFFFF', line: VC.YEL, lw: 6 });
  // a convoy of the sixteen pictures rolling in along the road
  const all = p.all || [];
  const span = all.length * 240;
  all.forEach(([key, cam], i) => {           // a conveyor of round photos rolling left along the road
    const xx = (((i * 240 + 120 - u * 190) % span) + span) % span - 120;
    if (xx < -130 || xx > W + 130) return;
    VC.discPhoto(key, xx, 735 + 6 * Math.sin(t * 5 + i), 92, cam, { ring: '#FFFFFF', k: LK.pop(u, 0.3 + (xx / W) * 0.6, 0.45) });
  });
  const zk = LK.pop(u, c('zor') - 0.15, 0.4);
  if (zk > 0.01) { VC.speaker(260, 560, 0.55, 0.5 + 0.5 * Math.sin(t * 9), t, zk); }
  VC.pill('NAAM ZOR SE BOLO!', 1640, 585, u, c('naam', 1) - 0.15, { size: 44, font: VC.P, bg: VC.GRN, fg: '#FFFFFF', line: '#FFFFFF', lw: 6, rot: 0.03 });
};

// ======================================================================= chapter cards: a big road sign, the round's pictures hidden
VC.chapter = (name, u, sc, t) => {
  const p = LK.spec(name), d = LK.dur(sc);
  VC.bg(t, { seed: 50 + p.round, tint: p.col, tx: W / 2, ty: 420, tr: 900, ta: 0.12, speed: 520 });
  const k = clamp((u - 0.05) / 0.6), sw = 0.03 * Math.sin(u * 6) * Math.exp(-u * 2.2);
  VC.sign(W / 2, 360, 1240, 380, p.col, p.title[0], p.title[1], k, { swing: sw, postTo: 900 });
  const n = p.tiles.length;
  p.tiles.forEach(([key, cam], i) => {
    const gap = Math.min(250, 1560 / Math.max(1, n - 1)), x = W / 2 + (i - (n - 1) / 2) * gap, y = 720 + 8 * Math.sin(t * 2.2 + i), q = LK.pop(u, 0.7 + i * 0.12, 0.4);
    VC.discPhoto(key, x, y, 88, cam, { k: q, filter: 'blur(16px) saturate(1.2)', ring: '#FFFFFF' });
    VC.qmark(x, y, 44, q * 0.95);
  });
};
for (const ch of ['ch1', 'ch3', 'ch4']) S[ch] = (u, sc, t) => VC.chapter(ch, u, sc, t);

// ======================================================================= the sixteen vehicles
for (const k of ['cycle', 'moto', 'car', 'auto', 'bus', 'truck', 'tractor', 'exca', 'amb', 'fire', 'police', 'train', 'boat', 'ship', 'plane', 'heli'])
  S[k] = (u, sc, t) => VC.vehicle(k, u, sc, t);

// ======================================================================= road safety: a warning sign, a zebra crossing, look both ways
S.safety = (u, sc, t) => {
  const c = (w, n = 0) => VC.cue('safety', w, n), l2 = c('line2');
  VC.bg(t, { seed: 61, tint: VC.RED, tx: W / 2, ty: 380, tr: 800, ta: 0.08, speed: 0 });
  const mv = ease(clamp((u - (l2 - 0.5)) / 0.6));
  // line 1: a big warning sign
  if (mv < 1) {
    ctx.save(); ctx.globalAlpha *= 1 - mv;
    VC.warn(W / 2, 420 - 200 * mv, 1.45, LK.pop(u, 0.1, 0.5));
    VC.pill('ZAROORI BAAT!', W / 2, 160, u, 0.4, { size: 56, font: VC.P, bg: VC.RED, fg: '#FFFFFF', line: '#FFFFFF', lw: 6 });
    ctx.restore();
  }
  if (u > l2 - 0.5) {
    // the zebra crossing (drawn road, seen from above at a slant)
    ctx.save(); ctx.globalAlpha *= mv;
    ctx.fillStyle = VC.ASPH; ctx.beginPath(); ctx.moveTo(0, 470); ctx.lineTo(W, 470); ctx.lineTo(W, 880); ctx.lineTo(0, 880); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#F4F4F0'; ctx.fillRect(0, 470, W, 8); ctx.fillRect(0, 872, W, 8);
    for (let i = 0; i < 9; i++) { const x = 560 + i * 92; ctx.fillRect(x, 498, 58, 352); }
    ctx.restore();
    const hk = LK.pop(u, l2 - 0.2, 0.45);
    if (hk > 0.01) { ctx.save(); ctx.translate(W / 2, 205); ctx.scale(hk, hk); VC.fit('सड़क पार करते समय', 0, 0, 104, '#FFFFFF', 1300, { lwk: 0.16, ink: VC.INK }); ctx.restore(); }
    VC.signal(250, 520, 0.62, 2.0, 3, LK.pop(u, l2, 0.4));      // a red light: stop
    const ha = c('haath') - 0.2, da = c('dono') - 0.2;
    VC.pill('बड़े का हाथ पकड़ो', W / 2, 395, u, ha, { size: 62, bg: VC.YEL, fg: VC.INK, line: '#FFFFFF', lw: 7 });
    if (u > da) {
      const q = LK.pop(u, da, 0.45), sw = 30 * Math.sin((u - da) * 4);
      ctx.save(); ctx.translate(W / 2, 680); ctx.scale(q, q);
      VC.pill('दोनों तरफ देखो', 0, 0, 1, 0, { size: 60, bg: '#FFFFFF', fg: VC.INK, line: VC.GRN, lw: 8 });
      for (const s of [-1, 1]) {
        ctx.save(); ctx.translate(s * (420 + (s < 0 ? -sw : sw) * 0.5), 0);
        circle(0, 0, 70, VC.GRN, '#FFFFFF', 8);
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(s * 40, 0); ctx.lineTo(-s * 6, -34); ctx.lineTo(-s * 6, -14); ctx.lineTo(-s * 36, -14); ctx.lineTo(-s * 36, 14); ctx.lineTo(-s * 6, 14); ctx.lineTo(-s * 6, 34); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
  }
};

// ======================================================================= Awaaz pehchano: sound only, no picture
VC.night = (t, seed) => {      // the game's own look: a deep evening road
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1B2A55'); g.addColorStop(0.7, '#2D3F73'); g.addColorStop(1, '#3B4A7A');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const R = rng(seed || 9);
  for (let i = 0; i < 70; i++) { const x = R() * W, y = R() * 620, s = 1.5 + 2.5 * R(); ctx.globalAlpha = 0.35 + 0.5 * Math.abs(Math.sin(t * (0.6 + R()) + i)); circle(x, y, s, '#FFFFFF'); }
  ctx.globalAlpha = 1;
  VC.road(t, { speed: 200 });
};
S.game = (u, sc, t) => {
  VC.night(t, 3);
  const k = LK.pop(u, 0.05, 0.5);
  ctx.save(); ctx.translate(W / 2, 230); ctx.scale(k, k); ctx.rotate(-0.03); VC.sticker('AWAAZ PEHCHANO!', 0, 0, VC.P(150), VC.YEL, { lw: 36 }); ctx.restore();
  const k2 = LK.pop(u, 0.35, 0.45);
  ctx.save(); ctx.translate(W / 2, 395); ctx.scale(k2, k2); VC.fit('आवाज पहचानो!', 0, 0, 100, '#FFFFFF', 900, { lwk: 0.16, ink: VC.INK }); ctx.restore();
  // "photo nahi": a crossed-out picture frame, and three sound discs
  const pa = VC.cue('game', 'photo') - 0.2, pk = LK.pop(u, pa, 0.45);
  if (pk > 0.01) {
    ctx.save(); ctx.translate(1560, 650); ctx.scale(pk, pk); ctx.rotate(0.05);
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-130, -95, 260, 190, 18); ctx.fill();
    ctx.fillStyle = '#BFD7EE'; ctx.fillRect(-110, -75, 220, 150);
    ctx.fillStyle = '#7FB069'; ctx.beginPath(); ctx.moveTo(-110, 75); ctx.lineTo(-30, -10); ctx.lineTo(30, 45); ctx.lineTo(60, 15); ctx.lineTo(110, 75); ctx.closePath(); ctx.fill();
    circle(60, -40, 18, '#FFD23F');
    LK.crossMark(0, 0, 1.3, VC.RED);
    ctx.restore();
  }
  for (let i = 0; i < 3; i++) {
    const x = 330 + i * 300, y = 660 + 10 * Math.sin(t * 2.4 + i), q = LK.pop(u, 0.7 + i * 0.15, 0.4);
    VC.speaker(x, y, 0.62, 0.5 + 0.5 * Math.sin(t * 8 + i * 2), t, q);
    if (q > 0.01) { circle(x + 80, y - 80, 36, VC.YEL, VC.INK, 5); text(String(i + 1), x + 80, y - 78, { font: VC.P(44), fill: VC.INK }); }
  }
};
VC.gameQ = (name, u, sc, t) => {
  const p = LK.spec(name), d = LK.dur(sc), g = VC.game(name, p.tm), shown = u > g.rev, ts = u - g.ts;
  VC.night(t, 10 + p.n);
  VC.pill(`AWAAZ ${p.n}/3`, W / 2, 92, u, 0.1, { size: 40, font: VC.P, bg: VC.YEL, fg: VC.INK, line: '#FFFFFF', lw: 5 });
  const pre = 1 - ease(clamp((u - g.rev) / 0.35));
  if (pre > 0.01) {
    const lv = VC.level(p.env, ts), sk = LK.pop(u, 0.1, 0.45) * pre;
    VC.speaker(620, 470 + 6 * Math.sin(t * 2), 1.5, lv, t, sk, { wave: VC.YEL });
    VC.bars(620, 760, 640, 140, p.env, ts, t, sk * (ts > -0.2 && ts < p.d + 0.3 ? 1 : 0.3), VC.YEL);
    VC.qmark(1480, 300, 70, LK.pop(u, 0.4, 0.4) * pre);
  }
  if (u > g.c0 - 0.3 && u < g.rev + 0.35) {
    const a = ease(clamp((u - g.c0 + 0.3) / 0.3)) * (1 - ease(clamp((u - g.rev) / 0.35)));
    VC.signal(1480, 500, 1.0, clamp(g.rev - u, 0, g.count), g.count, a);
    if (!shown) VC.pill('सोचो!', 1480, 830, u, g.c0, { size: 52, bg: VC.YEL, line: '#FFFFFF' });
  }
  if (shown) {
    const q = LK.pop(u, g.rev, 0.5), box = [110, 160, 980, 610];
    VC.pane(p.hero, box, VC.camAt(p.camf, u - g.rev, Math.max(1, d - g.rev)), { sc: 0.6 + 0.4 * q, ring: p.col, alpha: clamp((u - g.rev) * 4) });
    VC.sign(1480, 430, 640, 310, p.col, p.name[0], VC.subOf(p.name), clamp((u - g.rev - 0.1) / 0.55), { swing: 0.03 * Math.sin((u - g.rev) * 7) * Math.exp(-(u - g.rev) * 2.5) });
    LK.tickMark(box[0] + box[2] - 30, box[1] + 30, 1.6 * LK.pop(u, g.rev + 0.25, 0.35), '#2EE67A');
    VC.burst(1480, 300, u, g.rev + 0.4, 220, p.col);
  }
};
for (const g of ['g1', 'g2', 'g3']) S[g] = (u, sc, t) => VC.gameQ(g, u, sc, t);

// ======================================================================= Pehchano quiz
S.quiz = (u, sc, t) => {
  VC.bg(t, { seed: 90, tint: VC.RED, tx: W / 2, ty: 330, tr: 760, ta: 0.12 });
  const k = LK.pop(u, 0.05, 0.5);
  ctx.save(); ctx.translate(W / 2, 240); ctx.scale(k, k); ctx.rotate(-0.03); VC.sticker('QUIZ TIME!', 0, 0, VC.P(176), VC.RED, { lw: 40 }); ctx.restore();
  const k2 = LK.pop(u, 0.4, 0.45);
  ctx.save(); ctx.translate(W / 2, 420); ctx.scale(k2, k2); VC.fit('ये कौन सी गाड़ी है?', 0, 0, 104, '#FFFFFF', 1300, { lwk: 0.16, ink: VC.INK }); ctx.restore();
  for (let i = 0; i < 5; i++) {
    const x = W / 2 + (i - 2) * 290, y = 680 + 12 * Math.sin(t * 2.4 + i), q = LK.pop(u, 0.6 + i * 0.13, 0.4);
    if (q <= 0.01) continue;
    ctx.save(); ctx.translate(x, y); ctx.scale(q, q); ctx.rotate((i - 2) * 0.05);
    ctx.fillStyle = 'rgba(20,30,50,0.25)'; ctx.beginPath(); ctx.roundRect(-105 + 6, -85 + 10, 210, 170, 22); ctx.fill();
    ctx.fillStyle = [VC.GRN, '#1565C0', '#6A3FB5', VC.RED, '#F57C00'][i]; ctx.beginPath(); ctx.roundRect(-105, -85, 210, 170, 22); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.stroke();
    text(String(i + 1), 0, 4, { font: VC.P(96), fill: '#FFFFFF' });
    ctx.restore();
    VC.qmark(x + 92, y - 78, 34, q);
  }
};
VC.quizQ = (name, u, sc, t) => {
  const p = LK.spec(name), d = LK.dur(sc), snd = p.kind === 'sound';
  const g = VC.game(name, p.tm, snd), shown = u > g.rev, ts = u - g.ts, qn = p.qn;
  VC.bg(t, { seed: 70 + qn, tint: shown ? p.col : null, ta: 0.1 });
  VC.pill(`SAWAAL ${qn}/5`, 620, 92, u, 0.1, { size: 40, font: VC.P, bg: VC.INK, fg: VC.YEL, line: '#FFFFFF', lw: 5 });
  for (let i = 0; i < 5; i++) VC.star(1400 + i * 78, 92, 28, i < qn - 1 || (i === qn - 1 && shown) ? VC.YEL : '#FFFFFF', 1);
  const box = [110, 160, 1000, 640], k = easeOutBack((u - 0.05) / 0.5);
  const flash = (w, h) => { if (u > g.rev && u < g.rev + 0.3) { ctx.fillStyle = `rgba(255,255,255,${0.55 * (1 - (u - g.rev) / 0.3)})`; ctx.fillRect(0, 0, w, h); } };
  if (!snd) {
    // a tight part close-up; at the answer it zooms out to the whole vehicle
    const r = ease(clamp((u - g.rev) / 0.9));
    if (p.after && shown) {          // the close-up was of another photo: the whole vehicle comes in
      const a = clamp((u - g.rev) / 0.45);
      VC.pane(p.after, box, VC.camAt(p.camfa, u - g.rev, Math.max(1, d - g.rev)), { sc: 0.9 + 0.1 * easeOutBack(a), ring: '#2EE67A', over: (w, h) => {
        if (a < 1) photo(p.photo, p.camq[1][0], p.camq[1][1], p.camq[1][2], [0, 0, w, h], { alpha: 1 - a }); flash(w, h); } });
    } else {
      const cam = shown ? VC.lerp3(VC.camAt(p.camq, g.rev, Math.max(1, g.rev)), VC.camAt(p.camf, u - g.rev - 0.9, Math.max(1, d - g.rev)), r) : VC.camAt(p.camq, u, Math.max(1, g.rev));
      VC.hidden({ style: 'part' }, box, cam, u, shown ? r : 0, p.photo, { sc: 0.7 + 0.3 * k, ring: shown ? '#2EE67A' : null, over: flash });
    }
    if (!shown) VC.pill('ZOOM!', box[0] + 150, box[1] + 80, u, 0.4, { size: 40, font: VC.P, bg: VC.YEL, fg: VC.INK, line: '#FFFFFF', lw: 5, rot: -0.05 });
  } else {
    const pre = 1 - ease(clamp((u - g.rev) / 0.35));
    if (pre > 0.01) {
      VC.speaker(box[0] + box[2] / 2, 430, 1.4, VC.level(p.env, ts), t, LK.pop(u, 0.1, 0.45) * pre);
      VC.bars(box[0] + box[2] / 2, 720, 640, 130, p.env, ts, t, pre * (ts > -0.2 && ts < p.d + 0.3 ? 1 : 0.3));
    }
    if (shown) VC.pane(p.photo, box, VC.camAt(p.camf, u - g.rev, Math.max(1, d - g.rev)), { sc: 0.6 + 0.4 * LK.pop(u, g.rev, 0.5), ring: '#2EE67A', over: flash });
  }
  const pre = 1 - ease(clamp((u - (g.c0 - 0.3)) / 0.3));
  if (!shown && pre > 0.01) VC.qmark(VC.RX, 470 + 8 * Math.sin(t * 2), 150, LK.pop(u, 0.35, 0.45) * pre);
  if (u > g.c0 - 0.3 && u < g.rev + 0.35) {
    const a = ease(clamp((u - g.c0 + 0.3) / 0.3)) * (1 - ease(clamp((u - g.rev) / 0.35)));
    VC.signal(VC.RX, 470, 1.0, clamp(g.rev - u, 0, g.count), g.count, a);
    if (!shown) VC.pill('सोचो!', VC.RX, 830, u, g.c0, { size: 52, bg: VC.YEL, line: '#FFFFFF' });
  }
  if (shown) {
    VC.sign(VC.RX, 430, 680, 330, p.col, p.name[0], VC.subOf(p.name), clamp((u - g.rev - 0.05) / 0.55), { swing: 0.03 * Math.sin((u - g.rev) * 7) * Math.exp(-(u - g.rev) * 2.5) });
    VC.burst(VC.RX, 300, u, g.rev + 0.4, 220, p.col);
    LK.tickMark(box[0] + box[2] - 30, box[1] + 30, 1.6 * LK.pop(u, g.rev + 0.2, 0.35), '#2EE67A');
  }
};
for (const q of ['q1', 'q2', 'q3', 'q4', 'q5']) S[q] = (u, sc, t) => VC.quizQ(q, u, sc, t);

// ======================================================================= Yaad rakho: all sixteen, each lit as it is said
S.yaad = (u, sc, t) => {
  const p = LK.spec('yaad'), c = (w, n = 0) => VC.cue('yaad', w, n);
  VC.bg(t, { seed: 33, tint: VC.YEL, tx: W / 2, ty: 470, tr: 900, ta: 0.08, speed: 120 });
  const hk = LK.pop(u, 0.1, 0.45) * (1 - clamp((u - (c('line2') - 0.4)) / 0.3));
  if (hk > 0.01) { ctx.save(); ctx.translate(W / 2, 470); ctx.scale(hk, hk); VC.sticker('YAAD RAKHO!', 0, 0, VC.P(150), VC.GRN, { lw: 34 }); ctx.restore(); }
  const gk = clamp((u - (c('line2') - 0.45)) / 0.4);
  if (gk <= 0) return;
  (p.all || []).forEach(([key, cam, dev, rom, eng, col, word], i) => {
    const row = Math.floor(i / 4), cl = i % 4, x = 60 + cl * 455, y = 112 + row * 190, w = 430, h = 172;
    const q = LK.pop(u, c('line2') - 0.45 + i * 0.04, 0.4), lit = c(word) - 0.1, on = u > lit;
    const bump = on && u < lit + 0.45 ? 1 + 0.08 * Math.sin(Math.PI * (u - lit) / 0.45) : 1;
    if (q <= 0.01) return;
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(q * bump, q * bump); ctx.translate(-w / 2, -h / 2);
    ctx.globalAlpha *= on ? 1 : 0.55;
    ctx.fillStyle = 'rgba(20,30,50,0.22)'; ctx.beginPath(); ctx.roundRect(6, 10, w, h, 22); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(0, 0, w, h, 22); ctx.fill();
    ctx.strokeStyle = on ? col : 'rgba(31,36,48,0.15)'; ctx.lineWidth = on ? 7 : 3; ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.roundRect(10, 10, 200, h - 20, 14); ctx.clip();
    if (IMG[key]) photo(key, cam[0], cam[1], cam[2], [10, 10, 200, h - 20], { filter: on ? 'saturate(1.1)' : 'saturate(0.4)' });
    ctx.restore();
    const two = eng !== rom, fitW = (str, px, mn) => { let f = px; while (textW(str, VC.F(f)) > w - 236 && f > mn) f -= 2; return f; };
    text(dev, 320, two ? 50 : 64, { font: VC.F(fitW(dev, 52, 24)), fill: on ? VC.INK : '#5A6070' });
    text(rom, 320, two ? 102 : 122, { font: VC.F(fitW(rom, 32, 18)), fill: on ? col : '#7A8090' });
    if (two) text(eng, 320, 140, { font: VC.F(fitW(eng, 28, 16)), fill: on ? '#5A6070' : '#8A90A0' });
    ctx.restore();
    if (on) VC.burst(x + w / 2, y + h / 2, u, lit, 60, col);
  });
  const e4 = VC.lineEnd('yaad', 4);
  if (u > e4) VC.confetti(u - e4);
};

// ======================================================================= end card: Shabaash, LIKE (tap -> blue), SUBSCRIBE -> SUBSCRIBED (no bell)
S.end = (u, sc, t) => {
  const p = LK.spec('end'), c = (w, n = 0) => VC.cue('end', w, n), lk = c('like') - 0.2, sb = c('subscribe') - 0.25;
  VC.bg(t, { seed: 8, tint: VC.YEL, tx: W / 2, ty: 260, tr: 700, ta: 0.16, speed: 300 });
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 200); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
  VC.sticker('MASTI LAB', W / 2, 400, '400 150px Anton', '#FFFFFF', { lw: 26, ls: '8px' });
  text('GAADIYAN SEEKHO, MASTI SE!', W / 2, 500, { font: '800 40px Poppins', ls: '5px', fill: VC.INK, alpha: clamp((u - 0.5) * 3) });
  if (u < lk + 0.3) {
    const a = 1 - clamp((u - lk) / 0.3);
    ctx.save(); ctx.globalAlpha *= a;
    const sk = LK.pop(u, 0.3, 0.45);
    ctx.save(); ctx.translate(W / 2, 690); ctx.scale(sk, sk); ctx.rotate(-0.03); VC.sticker('SHABAASH!', 0, 0, VC.P(118), VC.YEL, { lw: 30 }); ctx.restore();
    (p.tiles || []).forEach(([key, cam], i) => {
      const x = i < 4 ? 120 + i * 120 : 1440 + (i - 4) * 120, y = 690 + 10 * Math.sin(t * 2.5 + i);
      VC.discPhoto(key, x, y, 50, cam, { k: LK.pop(u, 0.5 + i * 0.07, 0.4), ring: '#FFFFFF' });
    });
    ctx.restore();
  }
  VC.confetti(u - 0.2);
  const likeX = W / 2 - 330, subX = W / 2 + 230, BY = 710, ltap = lk + 0.75, stap = sb + 0.7;
  if (u > lk) {
    const liked = u > ltap, bk = easeOutBack((u - lk) / 0.4) * (u > ltap && u < ltap + 0.12 ? 0.9 : 1);
    ctx.save(); ctx.translate(likeX, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-170 + 6, -62 + 10, 340, 124, 62); ctx.fill();
    ctx.fillStyle = liked ? '#1E88E5' : '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-170, -62, 340, 124, 62); ctx.fill();
    ctx.strokeStyle = liked ? '#FFFFFF' : VC.INK; ctx.lineWidth = 5; ctx.stroke();
    const tb = liked ? 1 + 0.25 * Math.exp(-(u - ltap) * 6) : 1;
    ctx.save(); ctx.translate(-80, -2); ctx.scale(tb, tb); VC.thumb(0, 0, 1.05, liked ? '#FFFFFF' : VC.INK); ctx.restore();
    text('LIKE', 40, 4, { font: '900 54px Poppins', fill: liked ? '#FFFFFF' : VC.INK, ls: '1px' });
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
