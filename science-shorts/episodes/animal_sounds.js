'use strict';
/* Long video: "Janwaron ki awaaz" -- a guess-the-animal game with real recordings (see episodes/animal_sounds.py).
   S[scene](u, sc, t): u = seconds since the scene started. Every animal scene: the cue line, the real sound over a
   heavily blurred photo with a big "?", a 3-2-1 countdown, the reveal (the photo turns sharp, the name in Hindi and
   English), the sound once more, one fact. Real photos only: no drawn faces or cartoon animals. The background of
   the template scenes is a bright sky-to-grass gradient here (LK.space below), and the header says MASTI SE SEEKHO. */

// the header under the channel name (engine/long.js brandL draws 'SCIENCE EXPLAINED'); only this episode loads this file
const _text0 = text;
text = function (str, ...rest) { return _text0(str === 'SCIENCE EXPLAINED' ? 'MASTI SE SEEKHO' : str, ...rest); };

const AS = (() => {
  const sp = (name) => LK.spec(name);
  // start / end (seconds from the scene start) of the scene's n-th line (0-based)
  function ln(scene, n) {
    const sc = TL.scenes[scene], l = TL.lines[sc.line + n];
    return l && l.scene === scene ? { s: l.s - sc.t0, e: l.e - sc.t0 } : { s: 1e9, e: 1e9 };
  }
  const word = (scene, w, n = 0) => LK.cue(scene, w, n);

  // ---------------------------------------------------------------- bright background: sky to grass, soft sun, bubbles
  function bg(t, o = {}) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#1E9BE0'); g.addColorStop(0.55, '#5EC8F2'); g.addColorStop(0.78, '#8FD3A8'); g.addColorStop(1, '#5DB761');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    LK.glow(W * 0.82 + 40 * Math.sin(t * 0.05), H * 0.12, 700, '#FFF3B0', 0.55);
    LK.glow(W * 0.12, H * 0.9, 650, o.tint || '#FFD23F', 0.18);
    const R = rng(o.seed || 41);
    ctx.save();
    for (let i = 0; i < 18; i++) {
      const x0 = R() * W, sp2 = 10 + R() * 18, ph = R() * (H + 200), r = 14 + R() * 46;
      const y = H + 100 - ((t * sp2 + ph) % (H + 200)), x = x0 + 30 * Math.sin(t * 0.4 + i * 1.7);
      ctx.globalAlpha = 0.10 + 0.10 * R();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
      ctx.globalAlpha *= 0.5; ctx.fillStyle = '#FFFFFF'; ctx.fill();
    }
    ctx.restore();
  }
  // a bright rounded frame around the picture
  function border(col) {
    ctx.save(); ctx.strokeStyle = col || C.yellow; ctx.lineWidth = 12; ctx.globalAlpha = 0.95;
    ctx.beginPath(); ctx.roundRect(12, 12, W - 24, H - 24, 30); ctx.stroke();
    ctx.restore();
  }
  // full-frame photo: blurred (q = 0) to sharp (q = 1), same camera
  function shot(key, u, d, cam, q) {
    const a = (cam && cam[0]) || [0.5, 0.5, 1.05], b = (cam && cam[1]) || [a[0], a[1], a[2] * 1.1];
    const k = ease(u / Math.max(0.5, d)), cx = lerp(a[0], b[0], k), cy = lerp(a[1], b[1], k), z = lerp(a[2], b[2], k);
    if (q < 1) {
      const s = LK.soft(key, 'blur(13px) brightness(0.92) saturate(1.35)');
      if (s) LK.drawSrc(s, cx, cy, z * 1.04);
    }
    if (q > 0) photo(key, cx, cy, z, [0, 0, W, H], { alpha: q });
  }
  // waveform bars from a loudness envelope (30 fps), playing from time t0
  function bars(env, u, t0, x, y, w, h, col = '#FFFFFF', alpha = 1, n = 33) {
    if (alpha <= 0.01) return;
    const f = (u - t0) * 30, mid = (n - 1) / 2, bw = w / n;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = col;
    for (let i = 0; i < n; i++) {
      const j = Math.floor(f - Math.abs(i - mid) * 0.7);
      const e = env && j >= 0 && j < env.length ? env[j] : 0;
      const wob = 0.5 + 0.5 * Math.sin(u * 9 + i * 1.3);
      const bh = Math.max(bw * 0.55, h * (0.08 + 0.92 * e * (0.75 + 0.25 * wob)) * (1 - 0.35 * Math.abs(i - mid) / mid));
      ctx.beginPath(); ctx.roundRect(x - w / 2 + i * bw + bw * 0.2, y - bh / 2, bw * 0.6, bh, bw * 0.3); ctx.fill();
    }
    ctx.restore();
  }
  // a little speaker with sound waves
  function speaker(x, y, s, u, col = '#FFFFFF') {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-34, -14); ctx.lineTo(-18, -14); ctx.lineTo(4, -34); ctx.lineTo(4, 34); ctx.lineTo(-18, 14); ctx.lineTo(-34, 14); ctx.closePath(); ctx.fill();
    ctx.lineWidth = 7;
    for (let k = 0; k < 3; k++) {
      ctx.globalAlpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(u * 8 - k * 1.2));
      ctx.beginPath(); ctx.arc(8, 0, 16 + k * 14, -0.75, 0.75); ctx.stroke();
    }
    ctx.restore();
  }
  // the big "?" disc
  function qdisc(x, y, r, u, a, col, out = 1) {
    const k = LK.pop(u, a, 0.45) * out;
    if (k <= 0.01) return;
    const wob = 1 + 0.035 * Math.sin(u * 5.5);
    ctx.save(); ctx.translate(x, y); ctx.scale(k * wob, k * wob); ctx.rotate(0.05 * Math.sin(u * 2.2));
    ctx.fillStyle = 'rgba(0,0,0,0.30)'; ctx.beginPath(); ctx.arc(8, 14, r, 0, TAU); ctx.fill();
    circle(0, 0, r, 'rgba(255,255,255,0.22)', '#FFFFFF', 12);
    circle(0, 0, r - 26, LK.rgba(col, 0.55));
    text('?', 0, 14, { font: `400 ${Math.round(r * 1.55)}px Anton`, fill: C.yellow, stroke: '#000', lw: 14, shadow: 20 });
    ctx.restore();
  }
  // 3-2-1 in the disc, with a ring that runs down
  function countdown(x, y, r, u, c0, col, n = 3) {
    if (u < c0 || u > c0 + n + 0.2) return;
    const out = 1 - clamp((u - c0 - n) / 0.2);
    ctx.save(); ctx.globalAlpha *= out;
    ctx.fillStyle = 'rgba(0,0,0,0.30)'; ctx.beginPath(); ctx.arc(x + 8, y + 14, r, 0, TAU); ctx.fill();
    circle(x, y, r, 'rgba(11,15,26,0.72)', 'rgba(255,255,255,0.35)', 12);
    const f = clamp((u - c0) / n);
    ctx.strokeStyle = col; ctx.lineWidth = 18; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - f)); ctx.stroke();
    const k = Math.min(n - 1, Math.floor(u - c0)), du = u - c0 - k;
    const sc = lerp(1.7, 1, easeOut(clamp(du / 0.22))) * (1 - 0.15 * clamp((du - 0.75) / 0.25));
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    text(String(n - k), 0, 12, { font: `400 ${Math.round(r * 1.45)}px Anton`, fill: '#FFFFFF', stroke: '#000', lw: 12, alpha: clamp(du / 0.1) });
    ctx.restore();
    ctx.restore();
  }
  // the name block (lower left, above the captions): Roman Hindi big, English under it
  function nameBlock(name, en, u, a, col, o = {}) {
    if (u < a) return null;
    const k = easeOutBack((u - a) / 0.5), out = LK.fout(u, o.until);
    const f1 = LK.fit(name, '400 Anton', o.size || 150, 900, '3px'), f2 = '800 50px Poppins';
    const w = Math.max(textW(name, f1, '3px'), textW(en, f2, '8px')) + 100, h = 252;
    const x = o.x ?? 64, y = o.y ?? 592;
    ctx.save(); ctx.globalAlpha *= clamp((u - a) / 0.2) * out;
    ctx.translate(x, y + h); ctx.scale(k, k); ctx.translate(0, -h);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(8, 12, w, h, 28); ctx.fill();
    ctx.fillStyle = 'rgba(8,12,26,0.80)'; ctx.beginPath(); ctx.roundRect(0, 0, w, h, 28); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(0, 0, 16, h, [28, 0, 0, 28]); ctx.fill();
    text(name, 52, 98, { font: f1, align: 'left', ls: '3px', fill: C.yellow, shadow: 14 });
    text(en, 54, 196, { font: f2, align: 'left', ls: '8px', fill: '#FFFFFF' });
    ctx.restore();
    return { x, y, w, h };
  }
  // pill label with an optional pulse (s)
  function pill(str, x, y, u, a, o = {}) {
    if (u < a) return;
    const k = easeOutBack((u - a) / 0.35) * LK.fout(u, o.until, 0.25) * (o.s || 1);
    if (k <= 0.01) return;
    const size = o.size || 50, font = `900 ${size}px Poppins`, ls = o.ls || '1px';
    const w = textW(str, font, ls) + size * 1.1, h = size * 1.6;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(o.rot || 0);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 9, w, h, h / 2); ctx.fill();
    ctx.fillStyle = o.bg || '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
    if (o.line) { ctx.strokeStyle = o.line; ctx.lineWidth = 6; ctx.stroke(); }
    text(str, 0, size * 0.06, { font, fill: o.fg || C.ink, ls });
    ctx.restore();
  }
  // the chapter tag as engine/long.js draws it (animal scenes turn the engine's off and fade this one out at the reveal)
  function tag(t, name, alpha = 1) {
    if (!TL.chapters || alpha <= 0.01) return;
    let c = null;
    for (const ch of TL.chapters) if (t >= ch.t0 - 0.01) c = ch;
    if (!c || c.num === undefined || c.num === null) return;
    const str = `CH ${c.num} · ${(c.short || c.title).toUpperCase()}`, f = '800 22px Poppins';
    const w = textW(str, f, '2px') + 44, sc = TL.scenes[name], a = clamp((t - sc.t0) / 0.5);
    ctx.save(); ctx.globalAlpha = 0.92 * a * alpha;
    ctx.fillStyle = 'rgba(5,9,20,0.62)'; ctx.beginPath(); ctx.roundRect(W - 56 - w, 42, w, 44, 22); ctx.fill();
    ctx.strokeStyle = LK.rgba(c.col || C.yellow, 0.8); ctx.lineWidth = 2; ctx.stroke();
    text(str, W - 56 - w / 2, 65, { font: f, ls: '2px', fill: '#fff' });
    ctx.restore();
  }
  // a small "n / 15" counter under the chapter tag
  function counter(n, of, u, col, alpha = 1) {
    const a = clamp((u - 0.2) / 0.4) * alpha;
    if (a <= 0.01) return;
    const s = `${n} / ${of}`, f = '900 30px Poppins', w = textW(s, f, '2px') + 44;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = 'rgba(5,9,20,0.62)'; ctx.beginPath(); ctx.roundRect(W - 56 - w, 104, w, 50, 25); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
    text(s, W - 56 - w / 2, 130, { font: f, ls: '2px', fill: '#FFFFFF' });
    ctx.restore();
  }
  // thumbs-up icon (about 110 px tall at s = 1)
  function thumb(x, y, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
    ctx.beginPath(); ctx.roundRect(-52, -6, 24, 58, 6); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-22, -6); ctx.lineTo(-8, -14); ctx.lineTo(4, -46); ctx.quadraticCurveTo(9, -58, 20, -54);
    ctx.quadraticCurveTo(31, -48, 25, -26); ctx.lineTo(20, -10); ctx.lineTo(44, -10); ctx.quadraticCurveTo(57, -9, 54, 4);
    ctx.lineTo(47, 43); ctx.quadraticCurveTo(44, 52, 34, 52); ctx.lineTo(-22, 52); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // gold medal (no face): a disc, a ribbon and a star
  function medal(x, y, r, u, a) {
    const k = LK.pop(u, a, 0.55);
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(0.06 * Math.sin(u * 2));
    ctx.fillStyle = '#E53935'; ctx.beginPath(); ctx.moveTo(-r * 0.55, -r * 0.6); ctx.lineTo(-r * 0.95, -r * 2.0); ctx.lineTo(-r * 0.35, -r * 2.0); ctx.lineTo(0, -r * 0.8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1E88E5'; ctx.beginPath(); ctx.moveTo(r * 0.55, -r * 0.6); ctx.lineTo(r * 0.95, -r * 2.0); ctx.lineTo(r * 0.35, -r * 2.0); ctx.lineTo(0, -r * 0.8); ctx.closePath(); ctx.fill();
    LK.glow(0, 0, r * 2.2, '#FFE082', 0.5);
    circle(0, 0, r, '#FFC107', '#FF8F00', 14); circle(0, 0, r * 0.74, null, '#FFE082', 6);
    ctx.fillStyle = '#FFF8E1'; ctx.beginPath();
    for (let i = 0; i < 10; i++) { const a2 = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.25 : r * 0.55; ctx.lineTo(Math.cos(a2) * rr, Math.sin(a2) * rr); }
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  return { sp, ln, word, bg, border, shot, bars, speaker, qdisc, countdown, nameBlock, pill, tag, counter, thumb, medal };
})();

// the templates' starry background becomes the bright one (TPL.chapter calls LK.space)
LK.space = (t, o = {}) => AS.bg(t, o);
LK.bgFor = (p, u, d, t, key) => {
  const k = p.bg_photo || key;
  if (k && IMG[k]) LK.backdrop(k, u, d, { filter: 'blur(6px) brightness(0.8) saturate(1.2)' });
  else AS.bg(t, { tint: p.tint });
};

// ======================================================================= hook: a real sound over a blurred photo
S.hook = (u, sc, t) => {
  const p = AS.sp('hook'), d = LK.dur(sc), L1 = AS.ln('hook', 1);
  AS.shot(p.photo, u, d, [[0.5, 0.5, 1.1], [0.5, 0.45, 1.2]], 0);
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(0, 0, W, H);
  const up = ease((u - L1.s + 0.2) / 0.5), y = lerp(440, 360, up), r = lerp(190, 150, up);
  AS.qdisc(W / 2, y, r, u, 0.05, '#64B5F6');
  const on = clamp((u - p.at + 0.15) / 0.15) * (1 - clamp((u - p.at - p.d - 0.2) / 0.3));
  AS.bars(p.env, u, p.at, W / 2 + 40, 720, 760, 170, '#FFFFFF', on);
  if (on > 0.01) { ctx.save(); ctx.globalAlpha *= on; AS.speaker(W / 2 - 440, 720, 1.4, u); ctx.restore(); }
  AS.pill('SUNO!', W / 2, 172, u, AS.ln('hook', 0).s - 0.1, { bg: C.yellow, size: 62, until: L1.s - 0.1 });
  AS.pill('YE KISKI AWAAZ HAI?', W / 2, 690, u, AS.word('hook', 'kiski') - 0.1, { size: 54, until: L1.s - 0.1 });
  // the promise
  const pk = AS.word('hook', 'pandrah') - 0.1, ak = AS.word('hook', 'asli') - 0.1, gk = AS.word('hook', 'guess') - 0.1;
  LK.slam('15 JANWAR', W / 2, 640, u, pk, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
  AS.pill('ASLI AWAAZ', W / 2 - 250, 790, u, ak, { bg: '#FFFFFF', size: 54, rot: -0.03 });
  AS.pill('GUESS KARO!', W / 2 + 270, 790, u, gk, { bg: '#FF7043', fg: '#FFFFFF', size: 54, rot: 0.03 });
  AS.border('#64B5F6');
};

// ======================================================================= title: fifteen blurred tiles, the game's name
S.title = (u, sc, t) => {
  const p = AS.sp('title'), d = LK.dur(sc);
  AS.bg(t);
  const cols = 5, tw = 330, th = 222, gx = 22, gy = 22, x0 = (W - cols * tw - (cols - 1) * gx) / 2, y0 = 120;
  (p.photos || []).forEach((k, i) => {
    const cx = x0 + (i % cols) * (tw + gx), cy = y0 + Math.floor(i / cols) * (th + gy);
    const q = easeOutBack((u - 0.05 - i * 0.05) / 0.4);
    if (q <= 0.01) return;
    ctx.save(); ctx.translate(cx + tw / 2, cy + th / 2); ctx.scale(q, q); ctx.rotate(0.03 * Math.sin(i * 2.3 + u));
    ctx.beginPath(); ctx.roundRect(-tw / 2, -th / 2, tw, th, 22); ctx.save(); ctx.clip();
    const s = LK.soft(k, 'blur(13px) brightness(0.92) saturate(1.35)'); if (s) LK.drawSrc(s, 0.5, 0.5, 1.1, [-tw / 2, -th / 2, tw, th]);
    ctx.restore();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.stroke();
    text('?', 0, 8, { font: '400 120px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: 0.9 });
    ctx.restore();
  });
  ctx.fillStyle = `rgba(0,0,0,${0.35 * clamp((u - 0.6) / 0.4)})`; ctx.fillRect(0, 0, W, H);
  const k = LK.pop(u, 0.7, 0.5);
  if (k > 0.01) {
    ctx.save(); ctx.translate(W / 2, 470); ctx.scale(k, k); ctx.rotate(-0.02);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-760 + 10, -190 + 14, 1520, 380, 44); ctx.fill();
    ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.roundRect(-760, -190, 1520, 380, 44); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.stroke();
    text('JANWARON KI AWAAZ', 0, -52, { font: '400 150px Anton', fill: C.ink, ls: '3px' });
    text('KA KHEL!', 0, 100, { font: '400 120px Anton', fill: '#E53935', ls: '6px' });
    ctx.restore();
  }
  AS.border(C.yellow);
};

// ======================================================================= rules: listen, count, say it
S.rules = (u, sc, t) => {
  AS.bg(t, { seed: 7 });
  const L = AS.ln('rules', 0);
  const steps = [['SUNO', AS.word('rules', 'awaaz') - 0.15, '#4FC3F7'], ['3 - 2 - 1', AS.word('rules', 'aur') - 0.1, C.yellow],
                 ['BOLO!', AS.word('rules', 'bolo') - 0.2, '#FF7043']];
  LK.slam('KHEL KE NIYAM', W / 2, 190, u, L.s - 0.3, { font: '400 110px Anton', fill: '#FFFFFF', ls: '4px' });
  steps.forEach(([lab, a, col], i) => {
    const x = W / 2 + (i - 1) * 540, y = 560, k = easeOutBack((u - a) / 0.45);
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-220 + 8, -230 + 12, 440, 460, 36); ctx.fill();
    ctx.fillStyle = 'rgba(8,12,26,0.82)'; ctx.beginPath(); ctx.roundRect(-220, -230, 440, 460, 36); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.stroke();
    circle(-150, -160, 44, col); text(String(i + 1), -150, -154, { font: '400 60px Anton', fill: C.ink });
    if (i === 0) { AS.speaker(-30, -10, 2.6, u, '#FFFFFF'); }
    if (i === 1) {
      ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.lineCap = 'round';
      const f = ((u - a) / 3) % 1;
      ctx.beginPath(); ctx.arc(0, -20, 110, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - f)); ctx.stroke();
      text(String(3 - Math.floor(((u - a) % 3))), 0, -10, { font: '400 150px Anton', fill: '#FFFFFF' });
    }
    if (i === 2) {
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-140, -120, 280, 180, 40); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-60, 50); ctx.lineTo(-100, 120); ctx.lineTo(0, 55); ctx.closePath(); ctx.fill();
      text('!!', 0, -26, { font: '400 120px Anton', fill: col });
    }
    text(lab, 0, 170, { font: '400 78px Anton', fill: col, ls: '3px' });
    ctx.restore();
  });
  AS.border(C.yellow);
};

// ======================================================================= chapter cards: the template on a blurred photo
['ch1', 'ch2', 'ch3', 'ch4'].forEach((name) => {
  S[name] = (u, sc, t) => {
    const p = AS.sp(name), d = LK.dur(sc), keep = LK.space;
    LK.space = () => { LK.backdrop(p.bg, u, d, { filter: 'blur(5px) brightness(0.68) saturate(1.25)' }); };
    try { TPL.chapter(u, sc, p, t); } finally { LK.space = keep; }
    AS.border(p.col);
  };
});

// ======================================================================= an animal: listen, count, reveal, listen, fact
function animalScene(name, u, sc, t) {
  const p = AS.sp(name), d = LK.dur(sc), [S1, CD, CNT, RL, S2] = p.tm, col = p.col;
  const A = AS.ln(name, 0), B = AS.ln(name, 1), F = AS.ln(name, 2);
  const s1 = A.e + S1, rev = B.s - RL, c0 = rev - CNT, s2 = B.e + S2;
  const q = clamp((u - rev) / 0.45);
  AS.shot(p.photo, u, d, p.cam, ease(q));
  if (q < 1) { ctx.fillStyle = `rgba(0,0,0,${0.14 * (1 - q)})`; ctx.fillRect(0, 0, W, H); }
  if (u > rev && u < rev + 0.35) { ctx.fillStyle = `rgba(255,255,255,${0.7 * (1 - (u - rev) / 0.35)})`; ctx.fillRect(0, 0, W, H); }
  // before the reveal: SUNO!, the "?", the waveform, the countdown
  if (u < rev + 0.3) {
    const out = 1 - clamp((u - c0) / 0.25);
    AS.pill('SUNO!', W / 2, 172, u, A.s - 0.1, { bg: C.yellow, size: 60, until: rev - 0.2 });
    AS.qdisc(W / 2, 440, 190, u, 0.1, col, out);
    AS.countdown(W / 2, 440, 190, u, c0, col, CNT);
    const on = clamp((u - s1 + 0.15) / 0.15) * (1 - clamp((u - s1 - p.d1 - 0.15) / 0.3));
    AS.bars(p.env1, u, s1, W / 2 + 40, 735, 760, 170, '#FFFFFF', on);
    if (on > 0.01) { ctx.save(); ctx.globalAlpha *= on; AS.speaker(W / 2 - 440, 735, 1.4, u); ctx.restore(); }
    AS.pill('JAWAAB BOLO!', W / 2, 735, u, c0 + 0.1, { bg: '#FF7043', fg: '#FFFFFF', size: 56, until: rev - 0.05 });
  }
  // after the reveal: the name, the call, the fact
  if (u > rev) {
    const g = ctx.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, `rgba(0,0,0,${0.45 * q})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 300);
    const nb = AS.nameBlock(p.name, p.en, u, rev + 0.05, col);
    // the call: a speech pill next to the name, bouncing with the second sound
    const cw = (p.call || '').split(' ')[0].toLowerCase().replace(/[^a-z]/g, '').slice(0, 6);
    const ca = Math.min(AS.word(name, cw) - 0.05, s2 - 0.2);
    const env = p.env2 || [], j = Math.floor((u - s2) * 30), e = j >= 0 && j < env.length ? env[j] : 0;
    if (nb) {
      const fc = '900 54px Poppins', cwid = textW(p.call, fc, '1px') + 60;
      const on = clamp((u - s2 + 0.1) / 0.15) * (1 - clamp((u - s2 - p.d2 - 0.1) / 0.3));
      if (p.cup) {      // above the name block, where this animal's face would be under the usual place
        const cx = nb.x + 6 + cwid / 2, cy = nb.y - 66;
        AS.pill(p.call, cx, cy, u, ca, { bg: '#FFFFFF', line: col, size: 54, rot: -0.03, s: 1 + 0.12 * e, until: F.s - 0.15 });
        AS.bars(env, u, s2, cx + cwid / 2 + 170, cy, 280, 76, '#FFFFFF', on, 17);
      } else {
        const cx = Math.min(W - 80 - cwid / 2, nb.x + nb.w + 40 + cwid / 2);
        AS.pill(p.call, cx, nb.y + 80, u, ca, { bg: '#FFFFFF', line: col, size: 54, rot: -0.04, s: 1 + 0.12 * e, until: F.s - 0.15 });
        AS.bars(env, u, s2, cx, nb.y + 190, Math.max(300, Math.min(cwid, 460)), 80, '#FFFFFF', on, 21);
      }
    }
    // the fact
    const fx = W * (p.fx || 0.5);
    AS.pill(p.fact, fx, 180, u, F.s - 0.1, { bg: C.yellow, size: 52 });
    if (u > F.s - 0.1) text('MAZEDAAR BAAT', fx, 108, { font: '800 26px Poppins', ls: '6px', fill: '#FFFFFF', shadow: 10, alpha: LK.fin(u, F.s) });
  }
  const hud = 1 - clamp((u - rev) / 0.3);          // the chapter tag and counter make way for the animal at the reveal
  AS.tag(t, name, hud);
  AS.counter(p.num, p.of, u, col, hud);
  AS.border(col);
}
['dog', 'cat', 'cow', 'goat', 'horse', 'donkey', 'rooster', 'lion', 'elephant', 'monkey', 'tiger', 'crow', 'peacock', 'frog', 'bee']
  .forEach((k) => { S[k] = (u, sc, t) => animalScene(k, u, sc, t); });

// ======================================================================= quiz: sounds only, then the answer
S.quiz = (u, sc, t) => {
  AS.bg(t, { seed: 9, tint: '#FF7043' });
  const L0 = AS.ln('quiz', 0);
  LK.slam('AB TUM BATAO!', W / 2, 300, u, L0.s - 0.2, { font: '400 170px Anton', fill: C.yellow, ls: '4px' });
  AS.pill('BINA PHOTO KE PEHCHAANO!', W / 2, 470, u, AS.word('quiz', 'bina') - 0.1, { size: 56 });
  [0, 1, 2].forEach((i) => {
    const k = LK.pop(u, AS.word('quiz', 'bina') + 0.2 + i * 0.15, 0.4);
    if (k <= 0.01) return;
    ctx.save(); ctx.translate(W / 2 + (i - 1) * 320, 700); ctx.scale(k, k);
    circle(0, 0, 110, 'rgba(8,12,26,0.8)', '#FFFFFF', 10);
    text('?', -18, 10, { font: '400 150px Anton', fill: C.yellow });
    text(String(i + 1), 62, 64, { font: '400 60px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8 });
    ctx.restore();
  });
  AS.border('#FF7043');
};
function quizScene(name, u, sc, t) {
  const p = AS.sp(name), [S1, CD, CNT, RL] = p.tm, col = '#FF7043';
  const A = AS.ln(name, 0), B = AS.ln(name, 1);
  const s1 = A.e + S1, rev = B.s - RL, c0 = rev - CNT;
  AS.bg(t, { seed: 20 + p.num, tint: '#FF7043' });
  LK.slam('AWAAZ NUMBER ' + p.num, W / 2, 175, u, A.s - 0.15, { font: '400 110px Anton', fill: '#FFFFFF', ls: '4px', until: rev - 0.1 });
  const out = 1 - clamp((u - c0) / 0.25);
  if (u < rev + 0.3) {
    AS.qdisc(W / 2, 470, 200, u, 0.1, col, out);
    AS.countdown(W / 2, 470, 200, u, c0, col, CNT);
    const on = clamp((u - s1 + 0.15) / 0.15) * (1 - clamp((u - s1 - p.d1 - 0.15) / 0.3));
    AS.bars(p.env1, u, s1, W / 2 + 40, 775, 760, 170, '#FFFFFF', on);
    if (on > 0.01) { ctx.save(); ctx.globalAlpha *= on; AS.speaker(W / 2 - 440, 775, 1.4, u); ctx.restore(); }
    AS.pill('JAWAAB BOLO!', W / 2, 775, u, c0 + 0.1, { bg: C.yellow, size: 56, until: rev - 0.05 });
  }
  if (u > rev) {
    LK.rays(W / 2, 478, 900, u, rev, '#FFFFFF', 0.16);
    const k = LK.pop(u, rev, 0.5);
    if (k > 0.01) {
      ctx.save(); ctx.translate(W / 2, 478); ctx.scale(k, k);
      ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.arc(10, 16, 258, 0, TAU); ctx.fill();
      LK.disc(p.photo, 0, 0, 258, p.focus[0], p.focus[1], p.focus[2], { ring: '#FFFFFF', lw: 14 });
      ctx.restore();
    }
    LK.slam('SAHI JAWAAB!', W / 2, 128, u, rev + 0.1, { font: '400 100px Anton', fill: '#2EE67A', ls: '3px' });
    LK.slam(p.name + ' · ' + p.en, W / 2, 815, u, rev + 0.35, { font: '400 104px Anton', fill: C.yellow, ls: '3px' });
  }
  AS.border(col);
}
['q1', 'q2', 'q3'].forEach((k) => { S[k] = (u, sc, t) => quizScene(k, u, sc, t); });

// ======================================================================= recap: all fifteen, sharp, with their names
S.recap = (u, sc, t) => {
  const p = AS.sp('recap'), d = LK.dur(sc), L0 = AS.ln('recap', 0);
  AS.bg(t, { seed: 5 });
  const cols = 5, tw = 330, th = 226, gx = 22, gy = 24, x0 = (W - cols * tw - (cols - 1) * gx) / 2, y0 = 136;
  const n = (p.photos || []).length, t1 = L0.e;
  p.photos.forEach((k, i) => {
    const a = 0.5 + i * (t1 - 0.6) / n, q = easeOutBack((u - a) / 0.4);
    if (q <= 0.01) return;
    const cx = x0 + (i % cols) * (tw + gx), cy = y0 + Math.floor(i / cols) * (th + gy), f = p.focus[i];
    const hi = Math.floor(((u - t1 - 0.3) * 2.2) % n) === i && u > t1 + 0.3 ? 1 : 0;
    ctx.save(); ctx.translate(cx + tw / 2, cy + th / 2); ctx.scale(q * (1 + 0.06 * hi), q * (1 + 0.06 * hi));
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.roundRect(-tw / 2 + 6, -th / 2 + 10, tw, th, 22); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-tw / 2, -th / 2, tw, th, 22); ctx.save(); ctx.clip();
    photo(k, f[0], f[1], Math.max(1, f[2] * 0.9), [-tw / 2, -th / 2, tw, th]);
    const g = ctx.createLinearGradient(0, th / 2 - 80, 0, th / 2); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.8)');
    ctx.fillStyle = g; ctx.fillRect(-tw / 2, th / 2 - 80, tw, 80);
    ctx.restore();
    ctx.strokeStyle = hi ? C.yellow : '#FFFFFF'; ctx.lineWidth = hi ? 10 : 6; ctx.beginPath(); ctx.roundRect(-tw / 2, -th / 2, tw, th, 22); ctx.stroke();
    text(p.names[i], 0, th / 2 - 34, { font: LK.fit(p.names[i], '400 Anton', 50, tw - 30, '2px'), ls: '2px', fill: C.yellow, stroke: '#000', lw: 8 });
    ctx.restore();
  });
  AS.border(C.yellow);
};

// ======================================================================= end card: medal, then badge, LIKE, SUBSCRIBE (no bell)
S.end = (u, sc, t) => {
  const p = AS.sp('end'), d = LK.dur(sc), L1 = AS.ln('end', 1);
  AS.bg(t, { seed: 3 });
  // line 1: "ustaad ban gaye!"
  const m1 = 1 - clamp((u - L1.s + 0.3) / 0.35);
  if (m1 > 0.01) {
    ctx.save(); ctx.globalAlpha *= m1;
    LK.rays(W / 2, 560, 1000, u, 0.1, '#FFFFFF', 0.18);
    AS.medal(W / 2, 560, 150, u, 0.15);
    LK.slam('SHAABAASH!', W / 2, 178, u, 0.25, { font: '400 130px Anton', fill: C.yellow, ls: '4px' });
    AS.pill('AWAAZ KE USTAAD!', W / 2, 800, u, AS.word('end', 'ustaad') - 0.1, { bg: '#FFFFFF', size: 58 });
    ctx.restore();
  }
  // line 2: badge, name, LIKE then SUBSCRIBE
  const u2 = u - (L1.s - 0.3);
  if (u2 > 0) {
    ctx.save(); ctx.globalAlpha *= clamp(u2 / 0.3);
    const k = easeOutBack(u2 / 0.5);
    ctx.save(); ctx.translate(W / 2, 215); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
    LK.slam((TL.channel || '').toUpperCase(), W / 2, 410, u2, 0.15, { font: '400 150px Anton', ls: '8px' });
    text('MASTI SE SEEKHO', W / 2, 505, { font: '800 40px Poppins', ls: '6px', fill: '#FFFFFF', shadow: 12, alpha: clamp((u2 - 0.4) * 3) });
    ctx.restore();
    const lk = AS.word('end', 'like'), lc = lk + 0.45, sb = LK.num(p.at, AS.word('end', 'subscribe')), scl = sb + 0.6;
    const LX = W / 2 - 330, SX = W / 2 + 250, BY = 690;
    // LIKE
    if (u > lk - 0.2) {
      const liked = u > lc, bk = easeOutBack((u - lk + 0.2) / 0.4) * (u > lc && u < lc + 0.12 ? 0.92 : 1);
      ctx.save(); ctx.translate(LX, BY); ctx.scale(bk, bk);
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-190 + 6, -62 + 10, 380, 124, 62); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-190, -62, 380, 124, 62); ctx.fill();
      const blue = '#1E88E5', tk = liked ? 1 + 0.25 * Math.max(0, 1 - (u - lc) / 0.3) : 1;
      ctx.save(); ctx.translate(-92, 4); ctx.scale(tk, tk); AS.thumb(0, 0, 0.78, liked ? blue : C.ink); ctx.restore();
      text('LIKE', 48, 4, { font: '900 58px Poppins', fill: liked ? blue : C.ink, ls: '2px' });
      ctx.restore();
    }
    // SUBSCRIBE -> SUBSCRIBED
    if (u > sb - 0.2) {
      const done = u > scl, bk = easeOutBack((u - sb + 0.2) / 0.4) * (u > scl && u < scl + 0.12 ? 0.92 : 1);
      ctx.save(); ctx.translate(SX, BY); ctx.scale(bk, bk);
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-290 + 6, -62 + 10, 580, 124, 62); ctx.fill();
      ctx.fillStyle = done ? '#3B3F48' : '#FF0000'; ctx.beginPath(); ctx.roundRect(-290, -62, 580, 124, 62); ctx.fill();
      text(done ? 'SUBSCRIBED' : 'SUBSCRIBE', done ? 34 : 0, 4, { font: '900 54px Poppins', fill: '#fff', ls: '1px' });
      if (done) LK.tickMark(-212, 0, 0.95, '#2EE67A');
      ctx.restore();
    }
    // the pointer: to LIKE, then to SUBSCRIBE
    if (u > lk - 0.1 && u < scl + 0.9) {
      let px, py;
      if (u < sb) {
        const a = ease((u - lk + 0.1) / 0.5); px = lerp(W / 2 + 120, LX + 40, a); py = lerp(1010, BY + 24, a) + (u > lc && u < lc + 0.15 ? 8 : 0);
      } else {
        const a = ease((u - sb) / 0.55); px = lerp(LX + 40, SX + 60, a); py = lerp(BY + 24, BY + 24, a) + (u > scl && u < scl + 0.15 ? 8 : 0);
      }
      LK.hand(px, py, 1 - ease((u - scl - 0.6) / 0.3));
    }
  }
  AS.border(C.yellow);
};
