'use strict';
/* Long video: "Prithvi ke andar kya hai?" — hand-drawn scenes for engine/long.js (chapter cards, the aurora photo,
   the quizzes and the recap are templates: see SCENES in episodes/earth_inside.py). S[scene](u, sc, t):
   u = seconds since the scene started. This episode swaps the starry background of the chapter cards for a warm
   underground one (EI.bg), draws the cut-away Earth (EI.earthCut, layers not to scale: the crust is drawn thicker
   than it is so it can be seen) and adds a depth meter on the left (0 -> 6,371 km) from the first dig to the
   centre (EI.meter, drawn over every frame by the window.frame wrapper at the bottom of this file). */

const EI = (() => {
  // seconds from the scene start: a caption word (which = 0-based repeat) or 'lineN' (the start of the scene's n-th line)
  function cue(scene, word, which = 0) {
    const m = /^line(\d+)$/.exec(word);
    if (!m) return LK.cue(scene, word, which);
    const sc = TL.scenes[scene]; let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) if (++k === +m[1]) return TL.lines[i].s - sc.t0;
    return 1e9;
  }
  const hex = (h) => { h = h.replace('#', ''); const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  function mix(a, b, k) {
    const p = hex(a), q = hex(b); k = clamp(k);
    return `rgb(${Math.round(lerp(p[0], q[0], k))},${Math.round(lerp(p[1], q[1], k))},${Math.round(lerp(p[2], q[2], k))})`;
  }
  // cross-fade weight of a part of a scene that runs from a to b (seconds), with f-second fades
  const part = (u, a, b, f = 0.35) => clamp((u - a) / f + 1) * (1 - clamp((u - b) / f));
  const SPACE0 = LK.space;          // the starry background (title, magnet and shield scenes)

  // ------------------------------------------------------------------ underground background
  const CACHE = {};
  function noiseTex(seed, size, n, cols, rmin, rmax) {
    const id = 'n|' + seed;
    if (CACHE[id]) return CACHE[id];
    const c = LK.mk(size, size), g = c.getContext('2d'), R = rng(seed);
    for (let i = 0; i < n; i++) {
      const x = R() * size, y = R() * size, r = rmin + R() * (rmax - rmin);
      g.fillStyle = cols[Math.floor(R() * cols.length)];
      g.globalAlpha = 0.25 + 0.5 * R();
      g.beginPath(); g.ellipse(x, y, r, r * (0.5 + 0.5 * R()), R() * TAU, 0, TAU); g.fill();
    }
    return (CACHE[id] = c);
  }
  function strataBg() {
    if (CACHE.sbg) return CACHE.sbg;
    const c = LK.mk(W, H), g = c.getContext('2d'), R = rng(5);
    g.strokeStyle = 'rgba(255,200,150,0.06)'; g.lineWidth = 2;
    for (let k = 0; k < 14; k++) {
      const y0 = 40 + k * 78 + R() * 20, a = 6 + R() * 14, f = 0.002 + R() * 0.003, ph = R() * 10;
      g.beginPath(); for (let x = 0; x <= W; x += 16) { const y = y0 + a * Math.sin(x * f + ph) + 4 * Math.sin(x * 0.02 + k); x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    }
    for (let i = 0; i < 260; i++) {
      const x = R() * W, y = R() * H, r = 2 + R() * 7;
      g.fillStyle = `rgba(${150 + R() * 80},${100 + R() * 60},${70 + R() * 40},${0.05 + R() * 0.08})`;
      g.beginPath(); g.ellipse(x, y, r * 1.4, r, R() * 3, 0, TAU); g.fill();
    }
    return (CACHE.sbg = c);
  }
  function bg(t, o = {}) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#241309'); g.addColorStop(0.55, '#170C07'); g.addColorStop(1, '#0B0503');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.drawImage(strataBg(), 0, 0);
    const heat = o.heat ?? 1;
    LK.glow(W * 0.5 + 220 * Math.sin(t * 0.07), H * 1.08, 1150, o.tint && o.tint[0] === '#' ? o.tint : '#FF6A1F', 0.3 * heat);
    LK.glow(W * 0.85, H * 0.15 + 30 * Math.sin(t * 0.05), 700, '#FFB36B', 0.07);
    // embers drifting up
    const R = rng(o.seed || 21);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 34; i++) {
      const x0 = R() * W, sp = 18 + R() * 40, ph = R() * (H + 100), r = 1.5 + R() * 3;
      const y = H + 50 - ((t * sp + ph) % (H + 100)), x = x0 + 30 * Math.sin(t * 0.8 + i);
      ctx.globalAlpha = (0.25 + 0.5 * R()) * clamp(y / H * 1.4) * heat;
      circle(x, y, r, i % 3 ? '#FF9A3C' : '#FFD27A');
    }
    ctx.restore();
  }

  // ------------------------------------------------------------------ the Earth and its layers
  // radii as fractions of the Earth's radius (6,371 km): mantle top 0.955 (the crust is drawn far thicker than its
  // real 0.5%), core top 0.546 (2,890 km down), inner core 0.192 (1,220 km)
  const RAD = { crust: 1, mantle: 0.955, outer: 0.546, inner: 0.192 };
  const ORDER = ['crust', 'mantle', 'outer', 'inner'];
  const COL = { crust: '#C8A27A', mantle: '#FF7A2F', outer: '#FFB52E', inner: '#FFF2A8' };
  const NAME = { crust: 'CRUST', mantle: 'MANTLE', outer: 'BAHARI CORE', inner: 'ANDAR KA CORE' };
  function fillFor(L, x, y, r) {
    let g;
    if (L === 'crust') { g = ctx.createRadialGradient(x, y, r * 0.95, x, y, r); g.addColorStop(0, '#5E3E27'); g.addColorStop(1, '#B98C5F'); }
    else if (L === 'mantle') { g = ctx.createRadialGradient(x, y, r * 0.54, x, y, r * 0.96); g.addColorStop(0, '#FF9A2E'); g.addColorStop(0.45, '#E8611F'); g.addColorStop(1, '#8E2A12'); }
    else if (L === 'outer') { g = ctx.createRadialGradient(x, y, r * 0.19, x, y, r * 0.55); g.addColorStop(0, '#FFE066'); g.addColorStop(1, '#FF9F1C'); }
    else { g = ctx.createRadialGradient(x, y, 0, x, y, r * 0.2); g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.6, '#FFF6C8'); g.addColorStop(1, '#FFD95A'); }
    return g;
  }
  function earthPhoto(x, y, r, o = {}) {
    const q = LK.cut('earth', true); if (!q) { circle(x, y, r, '#2A5DA8'); return; }
    LK.cutDraw('earth', x, y, r / q.r, o);
  }
  // ring sector between radii ri..ro and angles a0..a1 (full circle when full)
  function ringPath(x, y, ri, ro, a0, a1, full) {
    ctx.beginPath();
    if (full) { ctx.arc(x, y, ro, 0, TAU); if (ri > 0) { ctx.moveTo(x + ri, y); ctx.arc(x, y, ri, 0, TAU, true); } return; }
    ctx.arc(x, y, ro, a0, a1); if (ri > 0) ctx.arc(x, y, ri, a1, a0, true); else ctx.lineTo(x, y);
    ctx.closePath();
  }
  /* the cut-away Earth centred at (x, y), radius r. o: open 0..1 (wedge opening), a0 (wedge start angle, default
     -PI/2), span (default PI/2), full (a whole cross-section, no photo), hl (layer name to light up; others dim),
     hlk (0..1 strength of that), flow (0..1 moving texture in mantle and outer core), alpha, glow (colour) */
  function earthCut(x, y, r, t, o = {}) {
    const open = o.open ?? 1, a0 = o.a0 ?? -Math.PI / 2, span = (o.span ?? Math.PI / 2) * open, a1 = a0 + span, full = !!o.full;
    ctx.save(); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    if (!full) {
      LK.glow(x, y, r * 1.4, o.glow || '#4D8DFF', 0.16);
      ctx.save();
      if (span > 0.002) { ctx.beginPath(); ctx.rect(x - 2 * r, y - 2 * r, 4 * r, 4 * r); ctx.moveTo(x, y); ctx.arc(x, y, r * 1.2, a0, a1); ctx.closePath(); ctx.clip('evenodd'); }
      earthPhoto(x, y, r);
      const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.2, x, y, r * 1.01);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.8, 'rgba(0,0,0,0.06)'); g.addColorStop(1, 'rgba(0,0,12,0.5)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      ctx.restore();
      if (span <= 0.002) { ctx.restore(); return; }
    } else LK.glow(x, y, r * 1.35, o.glow || '#FF8A3C', 0.2);
    ctx.save();
    ringPath(x, y, 0, r, a0, a1, full); ctx.clip();
    for (const L of ORDER) { ringPath(x, y, 0, r * RAD[L], a0, a1, full); ctx.fillStyle = fillFor(L, x, y, r); ctx.fill(); }
    // rock texture in the mantle, moving slowly; bright streaks in the liquid outer core
    const fl = o.flow ?? 0.5;
    ctx.save(); ringPath(x, y, r * RAD.outer, r * RAD.mantle, a0, a1, full); ctx.clip();
    ctx.globalAlpha *= 0.35; ctx.globalCompositeOperation = 'multiply';
    const tx = noiseTex(7, 512, 420, ['#7A1E08', '#5A1606', '#B5401A'], 6, 26), s = r * 2 / 512;
    ctx.translate(x, y); ctx.rotate(t * 0.01 * fl); ctx.drawImage(tx, -r, -r, 512 * s, 512 * s);
    ctx.restore();
    ctx.save(); ringPath(x, y, r * RAD.inner, r * RAD.outer, a0, a1, full); ctx.clip();
    ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,245,200,0.22)'; ctx.lineCap = 'round';
    for (let k = 0; k < 7; k++) {
      const rr = r * lerp(RAD.inner + 0.03, RAD.outer - 0.03, k / 6), ph = t * (0.5 + 0.12 * k) * fl + k * 1.7;
      ctx.lineWidth = Math.max(1.5, r * 0.012);
      for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.arc(x, y, rr, ph + j * 2.1, ph + j * 2.1 + 0.7); ctx.stroke(); }
    }
    ctx.restore();
    // layer boundaries
    ctx.strokeStyle = 'rgba(50,14,2,0.55)'; ctx.lineWidth = Math.max(1.5, r * 0.007);
    for (const L of ['mantle', 'outer', 'inner']) { ctx.beginPath(); full ? ctx.arc(x, y, r * RAD[L], 0, TAU) : ctx.arc(x, y, r * RAD[L], a0, a1); ctx.stroke(); }
    // light up one layer, dim the others
    const hk = o.hl ? (o.hlk ?? 1) : 0;
    if (hk > 0.01) {
      ORDER.forEach((L, i) => {
        if (L === o.hl) return;
        const ri = i < 3 ? r * RAD[ORDER[i + 1]] : 0;
        ringPath(x, y, ri, r * RAD[L], a0, a1, full); ctx.fillStyle = `rgba(8,4,2,${0.55 * hk})`; ctx.fill();
      });
      const i = ORDER.indexOf(o.hl), ri = i < 3 ? r * RAD[ORDER[i + 1]] : 0;
      ctx.save(); ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 24 * hk;
      ringPath(x, y, ri, r * RAD[o.hl], a0, a1, full); ctx.strokeStyle = `rgba(255,255,255,${0.85 * hk})`; ctx.lineWidth = 4; ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    LK.glow(x, y, r * 0.36, '#FFF6C0', 0.32 * (o.coreGlow ?? 1) * (full ? 1 : Math.min(1, span)));
    if (!full) {   // the two cut faces' edges
      ctx.strokeStyle = 'rgba(255,236,210,0.55)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x + r * Math.cos(a0), y + r * Math.sin(a0)); ctx.lineTo(x, y); ctx.lineTo(x + r * Math.cos(a1), y + r * Math.sin(a1)); ctx.stroke();
    }
    ctx.restore();
  }
  // point at radius fraction f, angle a of an Earth drawn at (x, y, r)
  const at = (x, y, r, f, a) => [x + r * f * Math.cos(a), y + r * f * Math.sin(a)];

  // ------------------------------------------------------------------ labels and marks
  // glass pill with a colour bar; pops in at a (seconds); o.until, o.size, o.col, o.sub, o.align ('center'|'left')
  function pill(str, x, y, u, a, o = {}) {
    if (u < a) return null;
    const k = easeOutBack((u - a) / 0.4) * LK.fout(u, o.until);
    if (k <= 0.01) return null;
    const size = o.size || 40, f = `900 ${size}px Poppins`, fs = `700 ${Math.round(size * 0.55)}px Poppins`, col = o.col || C.yellow;
    const w = Math.max(textW(str, f, '1px'), o.sub ? textW(o.sub, fs, '2px') : 0) + size * 1.3, h = size * (o.sub ? 2.35 : 1.6);
    const cx = o.align === 'left' ? x + w / 2 : x;
    ctx.save(); ctx.translate(cx, y); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-w / 2 + 5, -h / 2 + 8, w, h, 14); ctx.fill();
    ctx.fillStyle = o.bg || 'rgba(10,8,14,0.82)'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 14); ctx.fill();
    ctx.strokeStyle = LK.rgba(col, 0.9); ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, 12, h, [14, 0, 0, 14]); ctx.fill();
    text(str, 6, o.sub ? -size * 0.42 : size * 0.05, { font: f, fill: o.fg || '#FFFFFF', ls: '1px' });
    if (o.sub) text(o.sub, 6, size * 0.6, { font: fs, fill: col, ls: '2px' });
    ctx.restore();
    return { x: cx, y, w, h };
  }
  // a pointer from a point on a drawing to a pill
  function callout(px, py, lx, ly, str, u, a, col, o = {}) {
    if (u < a) return;
    const q = easeOut((u - a) / 0.4), out = LK.fout(u, o.until);
    if (out <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= out;
    pointer(px, py, lerp(px, lx, q), lerp(py, ly, q), 1, col);
    ctx.restore();
    pill(str, lx, ly, u, a + 0.15, Object.assign({ col }, o));
  }
  // a thick arrow from (x0, y0) to (x1, y1), drawn out to fraction q
  function arrow(x0, y0, x1, y1, q, col = '#FFFFFF', w = 12) {
    if (q <= 0.01) return;
    const x = lerp(x0, x1, q), y = lerp(y0, y1, q), an = Math.atan2(y1 - y0, x1 - x0);
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - Math.cos(an) * w * 1.6, y - Math.sin(an) * w * 1.6); ctx.stroke();
    ctx.translate(x, y); ctx.rotate(an);
    ctx.beginPath(); ctx.moveTo(w * 0.6, 0); ctx.lineTo(-w * 2.4, -w * 1.9); ctx.lineTo(-w * 2.4, w * 1.9); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  const fmt = (v) => LK.fmtNum(Math.round(v), 'intl');
  // white flash over the frame
  function flash(a) { if (a > 0.01) { ctx.save(); ctx.fillStyle = `rgba(255,250,235,${clamp(a)})`; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
  // screen shake offset (decays after a)
  function shake(u, a, amp = 18, dur = 0.8) {
    if (u < a || u > a + dur) return [0, 0];
    const k = 1 - (u - a) / dur;
    return [amp * k * Math.sin((u - a) * 70), amp * 0.6 * k * Math.cos((u - a) * 55)];
  }
  // a photo inside a circle; returns its view (v.pt(fx, fy) -> screen point)
  function discPhoto(key, x, y, r, cx, cy, z, o = {}) {
    if (!IMG[key]) return null;
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
    const v = photo(key, cx, cy, z, [x - r, y - r, 2 * r, 2 * r], o);
    ctx.restore();
    ctx.save(); ctx.strokeStyle = o.ring || 'rgba(255,255,255,0.85)'; ctx.lineWidth = o.lw || 8; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore();
    return v;
  }
  // a photo in a rounded frame with a camera move; returns its view
  function framePhoto(key, box, u, d, cam, o = {}) {
    const [x, y, w, h] = box, rr = o.r ?? 26;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.roundRect(x + 8, y + 12, w, h, rr); ctx.fill();
    ctx.beginPath(); ctx.roundRect(x, y, w, h, rr); ctx.clip();
    const v = LK.camera(key, u, d, cam, box, { filter: o.filter });
    ctx.restore();
    ctx.save(); ctx.strokeStyle = o.line || 'rgba(255,255,255,0.5)'; ctx.lineWidth = o.lw || 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, rr); ctx.stroke(); ctx.restore();
    return v;
  }

  // ------------------------------------------------------------------ rock layers, drill
  // a tall cached block of ground layers (soil and rock), w wide
  function ground(w, h, seed = 3) {
    const id = 'g|' + w + '|' + h + '|' + seed;
    if (CACHE[id]) return CACHE[id];
    const c = LK.mk(w, h), g = c.getContext('2d'), R = rng(seed);
    const bands = [['#3B2414', 34], ['#5A3A22', 90], ['#7A5434', 120], ['#8E6A48', 140], ['#6E5A4A', 160], ['#5F5248', 180], ['#7B6252', 170], ['#665044', 200], ['#574238', 260], ['#4C3830', 400]];
    let y = 0;
    for (const [col, bh] of bands) {
      const y1 = y + bh;
      g.fillStyle = col; g.beginPath(); g.moveTo(0, y);
      for (let x = 0; x <= w; x += 20) g.lineTo(x, y + 6 * Math.sin(x * 0.01 + y));
      for (let x = w; x >= 0; x -= 20) g.lineTo(x, y1 + 6 * Math.sin(x * 0.01 + y1));
      g.closePath(); g.fill();
      for (let i = 0; i < bh * w / 1400; i++) {      // pebbles
        const px = R() * w, py = y + R() * bh, pr = 2 + R() * (y < 200 ? 4 : 9);
        g.fillStyle = `rgba(${200 + R() * 55},${180 + R() * 50},${150 + R() * 50},${0.08 + R() * 0.16})`;
        g.beginPath(); g.ellipse(px, py, pr * 1.5, pr, R() * 3, 0, TAU); g.fill();
      }
      g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 3; g.beginPath();
      for (let x = 0; x <= w; x += 20) { const yy = y1 + 6 * Math.sin(x * 0.01 + y1); x ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke();
      y = y1;
      if (y > h) break;
    }
    return (CACHE[id] = c);
  }
  // a drill bit pointing down, its tip at (x, y)
  function drill(x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const g = ctx.createLinearGradient(-40, 0, 40, 0); g.addColorStop(0, '#5C636E'); g.addColorStop(0.45, '#E7EBF0'); g.addColorStop(1, '#4A515B');
    ctx.fillStyle = '#3C424B'; ctx.fillRect(-16, -900, 32, 760);                 // the shaft
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-42, -150); ctx.lineTo(42, -150); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(30,34,40,0.8)'; ctx.lineWidth = 6;                   // the spiral grooves, turning
    for (let k = 0; k < 5; k++) {
      const yy = -140 + ((k * 30 + t * 260) % 150), hw = 42 * (-yy / 150);
      ctx.beginPath(); ctx.moveTo(-hw, yy); ctx.lineTo(hw, yy - 18); ctx.stroke();
    }
    ctx.restore();
  }
  // sparks flying from (x, y) for a while after a
  function sparks(x, y, u, a, n = 26, col = '#FFD27A', spread = 1) {
    if (u < a || u > a + 1.6) return;
    const R = rng(Math.round(x + y));
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < n; i++) {
      const an = -Math.PI / 2 + (R() - 0.5) * 2.6 * spread, sp = 300 + R() * 500, tt = u - a - R() * 0.3;
      if (tt < 0) continue;
      const px = x + Math.cos(an) * sp * tt, py = y + Math.sin(an) * sp * tt + 600 * tt * tt;
      ctx.globalAlpha = clamp(1 - tt / 1.1); circle(px, py, 2.5 + R() * 3, col);
    }
    ctx.restore();
  }

  // ------------------------------------------------------------------ the depth meter (left side), from dig1 to inner
  const DEPTHS = [['crust', 0, 35], ['mantle', 35, 2890], ['outer', 2890, 5150], ['inner', 5150, 6371]];
  const MSC = ['dig1', 'crust', 'thin', 'dig2', 'mantle', 'magma', 'dig3', 'outer', 'dig4', 'inner'];
  const Y0 = 262, Y1 = 832, YC = Y0 + 14;            // bar top / bottom; the crust gets the first 14 px
  const depthY = (km) => (km <= 35 ? lerp(Y0, YC, km / 35) : lerp(YC, Y1, (km - 35) / (6371 - 35)));
  function depthAt(name, u, d) {
    const rise = (v0, v1, a, b) => lerp(v0, v1, ease((u - a) / Math.max(0.3, b - a)));
    switch (name) {
      case 'dig1': return rise(0, 35, 0.6, Math.min(d - 0.4, 2.6));
      case 'crust': case 'thin': return 35;
      case 'dig2': return rise(35, 2890, cue('dig2', 'chalo') - 0.1, d - 0.4);
      case 'mantle': case 'magma': return 2890;
      case 'dig3': return rise(2890, 5150, 0.5, d - 0.5);
      case 'outer': return 5150;
      case 'dig4': return rise(5150, 6371, 0.3, d - 0.5);
      default: return 6371;
    }
  }
  function meter(t) {
    if (!TL || t <= 0) return;
    const name = sceneAt(t);
    if (!MSC.includes(name)) return;
    const sc = TL.scenes[name], u = t - sc.t0, d = sc.t1 - sc.t0;
    let a = 1;
    if (name === 'dig1') a = clamp((u - 0.2) / 0.5);
    if (name === 'inner') a = 1 - clamp((u - (d - 0.9)) / 0.5);
    if (a <= 0.01) return;
    const km = depthAt(name, u, d), cur = km < 35 ? 'crust' : km < 2890 ? 'mantle' : km < 5150 ? 'outer' : 'inner';
    ctx.save(); ctx.globalAlpha = a;
    ctx.translate(-(1 - easeOut(a)) * 120, 0);
    LK.panel(40, 140, 206, 726, 1, { fill: 'rgba(8,6,10,0.72)', r: 22, line: 'rgba(255,255,255,0.22)' });
    text('GEHRAI', 143, 172, { font: '800 22px Poppins', ls: '4px', fill: 'rgba(255,255,255,0.8)' });
    text(fmt(km), 143, 214, { font: LK.fit(fmt(km), '400 Anton', 50, 150, '1px'), fill: C.yellow, ls: '1px' });
    text('KM', 143, 246, { font: '800 18px Poppins', ls: '3px', fill: 'rgba(255,255,255,0.75)' });
    const bx = 66, bw = 34;
    for (const [L, k0, k1] of DEPTHS) {
      const y0 = depthY(k0), y1 = depthY(k1), on = km > k0;
      ctx.fillStyle = on ? COL[L] : LK.rgba(COL[L], 0.18); ctx.fillRect(bx, y0, bw, y1 - y0);
      if (on && km < k1) { ctx.fillStyle = 'rgba(8,6,10,0.75)'; ctx.fillRect(bx, depthY(km), bw, y1 - depthY(km)); }
      const ly = L === 'crust' ? Y0 + 4 : (y0 + y1) / 2, lit = L === cur;
      const words = L === 'outer' ? ['BAHARI', 'CORE'] : L === 'inner' ? ['ANDAR KA', 'CORE'] : [NAME[L]];
      words.forEach((w, i) => text(w, 112, ly + (i - (words.length - 1) / 2) * 22 + (L === 'crust' ? 6 : 0), { font: `800 ${lit ? 19 : 17}px Poppins`, align: 'left', fill: lit ? COL[L] : 'rgba(255,255,255,0.45)', ls: '1px' }));
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2; ctx.strokeRect(bx, Y0, bw, Y1 - Y0);
    // the marker at the current depth
    const my = depthY(km);
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(bx - 4, my); ctx.lineTo(bx - 20, my - 11); ctx.lineTo(bx - 20, my + 11); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx, my); ctx.lineTo(bx + bw, my); ctx.stroke();
    LK.glow(bx + bw / 2, my, 40, '#FFFFFF', 0.4);
    ctx.restore();
  }
  return { cue, mix, part, SPACE0, bg, RAD, ORDER, COL, NAME, earthCut, earthPhoto, at, ringPath, pill, callout, arrow, fmt,
           flash, shake, discPhoto, framePhoto, ground, drill, sparks, noiseTex, meter };
})();

// chapter cards get the underground background (TPL.chapter calls LK.space), except the shield chapter; photo backdrops stay as they are
LK.space = (t, o = {}) => (sceneAt(t) === 'ch7' ? EI.SPACE0(t, o) : EI.bg(t, o));   // the shield chapter stays in space

// the depth meter is drawn over each finished frame (captions included; it stays left of x 250, above y 870)
(() => {
  const draw = window.render;
  window.render = (t) => { draw(t); EI.meter(t); };
  window.frame = (f, q) => { window.render(f / TL.fps); return cv.toDataURL('image/jpeg', q || 0.92).split(',')[1]; };
})();

const EC = EI.COL;

// ======================================================================= hook: dig straight down? quiz at the end; 12 km vs 6,400 km
S.hook = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EI.cue('hook', w, n);
  const l2 = c('line2') - 0.25, l3 = c('line3') - 0.25;
  const aA = 1 - clamp((u - l2) / 0.35), aB = EI.part(u, l2, l3), aC = clamp((u - l3) / 0.35);
  // A: the ground, a hole going straight down (the camera follows the drill)
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    const off = 620 * ease((u - 0.9) / Math.max(1, l2 - 1.2)), gy = 420 - off;
    LK.camera('fields', u, d, [[0.5, 0.55, 1.08], [0.5, 0.62, 1.16]], [0, -off - 240, W, 660]);
    const gc = EI.ground(W, 1500, 3);
    ctx.drawImage(gc, 0, gy);
    // the hole and the drill
    const dy = gy + 40 + Math.max(0, 900 * ease((u - 0.5) / Math.max(1, l2 - 0.7)));
    ctx.fillStyle = 'rgba(12,6,3,0.92)'; ctx.fillRect(W / 2 - 46, gy - 4, 92, dy - gy - 30);
    EI.drill(W / 2, dy, 0.9, t);
    EI.sparks(W / 2, dy, u, 0.6, 18, '#FFC46B');
    LK.slam('SEEDHA NEECHE KHODEIN?', W / 2 + 4, 175, u, c('seedha') - 0.1, { font: '400 104px Anton', ls: '2px' });
    chip('KYA MILEGA?', W / 2 + 470, 760, u, c('milega') - 0.2, { bg: C.yellow, fg: C.ink, size: 52, rot: -0.05 });
    // B: quiz promise, as a card that slides over
    ctx.restore();
  }
  if (aB > 0.01) {
    const ub = u - l2 + 0.35;
    ctx.save(); ctx.globalAlpha *= aB;
    EI.bg(t, { heat: 0.8 });
    LK.rays(W / 2, 520, 900, ub, 0.1, C.yellow, 0.12);
    LK.slam('END MEIN QUIZ!', W / 2, 220, u, c('quiz') - 0.15, { font: '400 150px Anton', fill: C.yellow, ls: '4px' });
    for (let i = 0; i < 3; i++) {
      const a = c('quiz') + 0.15 + i * 0.22, k = LK.pop(u, a, 0.5);
      if (k <= 0.01) continue;
      const x = W / 2 + (i - 1) * 330, y = 540 + 10 * Math.sin(t * 2 + i);
      ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((i - 1) * 0.06);
      LK.panel(-130, -150, 260, 300, 1, { r: 28, fill: 'rgba(20,14,40,0.9)', line: C.yellow, lw: 5 });
      text('?', 0, 12, { font: '400 220px Anton', fill: C.yellow, stroke: '#000', lw: 10 });
      ctx.restore();
    }
    EI.pill('KITNE JAWAB DE PAOGE?', W / 2, 800, u, c('kitne') - 0.1, { size: 46, col: C.yellow });
    ctx.restore();
  }
  // C: the deepest hole (about 12 km) next to the centre (about 6,400 km down)
  if (aC > 0.01) {
    const uc = u - l3;
    ctx.save(); ctx.globalAlpha *= aC;
    EI.SPACE0(t);
    const ex = 1380, ey = 520, er = 330;
    LK.glow(ex, ey, er * 1.6, '#3A7BFF', 0.2);
    const op = ease((u - c('prithvi')) / 0.8);
    EI.earthCut(ex, ey, er, t, { open: op, a0: -Math.PI, span: Math.PI / 2 });
    // the scale: one bar = the way to the centre
    const bx = 470, by0 = 170, by1 = 850, fill = ease((u - c('centre') + 0.1) / 1.4);
    LK.panel(bx - 40, by0 - 20, 80, by1 - by0 + 40, 1, { r: 20, fill: 'rgba(8,10,20,0.7)' });
    if (fill > 0) {
      const g = ctx.createLinearGradient(0, by0, 0, by1); g.addColorStop(0, '#C8A27A'); g.addColorStop(0.1, '#FF7A2F'); g.addColorStop(0.55, '#FFB52E'); g.addColorStop(1, '#FFF2A8');
      ctx.fillStyle = g; ctx.fillRect(bx - 22, by0, 44, (by1 - by0) * fill);
    }
    ctx.fillStyle = '#FF3B3B'; ctx.fillRect(bx - 26, by0, 52, 5);           // 12 km: thinner than this line
    EI.callout(bx + 30, by0 + 3, bx + 330, 250, 'SABSE GEHRA GADDHA', u, c('sabse') - 0.1, '#FF6B6B', { sub: 'LAGBHAG 12 KM', size: 38 });
    if (fill > 0.05) {
      text('LAGBHAG', bx + 70, by0 + (by1 - by0) * fill - 62, { font: '800 26px Poppins', align: 'left', ls: '3px', fill: '#fff', alpha: clamp(fill * 3) });
      text(EI.fmt(6400 * fill) + ' KM', bx + 70, by0 + (by1 - by0) * fill + 6, { font: '400 70px Anton', align: 'left', fill: C.yellow, ls: '1px', stroke: '#000', lw: 8, alpha: clamp(fill * 3) });
    }
    // the way down on the Earth: surface point to the centre
    const [sx, sy] = EI.at(ex, ey, er, 1, -Math.PI * 0.75), q = ease((u - c('centre')) / 1.2);
    if (q > 0) {
      ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.setLineDash([16, 12]);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(lerp(sx, ex, q), lerp(sy, ey, q)); ctx.stroke(); ctx.restore();
      if (q > 0.98) { circle(ex, ey, 14 + 3 * Math.sin(t * 6), '#FFFFFF'); EI.pill('CENTRE', ex + 110, ey + 40, u, c('centre') + 1.1, { size: 34, col: C.yellow }); }
    }
    circle(sx, sy, 9, '#FF3B3B');
    void uc;
    ctx.restore();
  }
};

// ======================================================================= title: the cut-away Earth opens
S.title = (u, sc, t) => {
  const d = LK.dur(sc), c = (w) => EI.cue('title', w);
  EI.SPACE0(t, { tint: '#FF6A1F' });
  const ex = 1360, ey = 530, er = 350, op = easeOut((u - 0.35) / 1.3);
  LK.glow(ex, ey, er * 1.8, '#FF7A2F', 0.25 * op);
  EI.earthCut(ex, ey, er * (1 + 0.04 * ease(u / d)), t, { open: op, a0: -Math.PI, span: Math.PI / 2 });
  ['crust', 'mantle', 'outer', 'inner'].forEach((L, i) => {
    const f = [0.98, 0.75, 0.37, 0.06][i], [px, py] = EI.at(ex, ey, er, f, -Math.PI * 0.72 - i * 0.1);
    if (u > 1.2 + i * 0.18) circle(px, py, 7, '#FFFFFF');
  });
  chip('6,371 KM KA SAFAR', 340, 300, u, 0.2, { bg: '#FF7A2F', fg: '#fff', size: 40, rot: -0.03 });
  LK.slam('PRITHVI KE ANDAR', 100, 440, u, 0.3, { font: '400 128px Anton', align: 'left', ls: '2px' });
  LK.slam('KYA HAI?', 100, 600, u, 0.55, { font: '400 190px Anton', align: 'left', fill: C.yellow, ls: '4px' });
  EI.pill('CHALO, ANDAR CHALEIN!', 100, 770, u, Math.max(0.9, c('andar') - 0.2), { size: 44, align: 'left', col: '#FF7A2F' });
};

// ======================================================================= egg: shell, white, yolk = crust, mantle, core
S.egg = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EI.cue('egg', w, n);
  EI.bg(t, { heat: 0.6 });
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.2, l4 = c('line4') - 0.2;
  // the egg: a whole one (the shell) and a cut one (white, yolk)
  const eq = LK.pop(u, 0.1, 0.5);
  ctx.save(); ctx.translate(470, 500); ctx.scale(eq, eq); ctx.translate(-470, -500);
  const v = EI.discPhoto('egg_cut', 470, 500, 270, 0.262, 0.42, 1.5, { ring: '#FFF2A8' });
  ctx.restore();
  const wq = LK.pop(u, c('chhilka') - 0.15, 0.45);
  if (wq > 0.01) { ctx.save(); ctx.translate(205, 250); ctx.scale(wq, wq); EI.discPhoto('egg', 0, 0, 110, 0.5, 0.5, 1.25, { ring: '#C8A27A', lw: 6 }); ctx.restore(); }
  if (v) {
    const [yx, yy] = v.pt(0.258, 0.333), [wx, wy] = v.pt(0.262, 0.68);
    EI.pill('CHHILKA', 205, 395, u, c('chhilka'), { size: 34, col: EC.crust, until: l4 });
    EI.callout(wx, wy, 470, 820, 'SAFED HISSA', u, c('safed'), '#FFFFFF', { size: 34, until: l4 });
    EI.callout(yx, yy, 640, 175, 'ZARDI', u, c('zardi'), EC.outer, { size: 34, until: l4 });
  }
  // the Earth, cut open towards the egg
  const ex = 1500, ey = 500, er = 300, op = ease((u - 0.3) / 1.0);
  EI.earthCut(ex, ey, er, t, { open: op, a0: -Math.PI, span: Math.PI / 2,
    hl: u > l4 ? null : u > l3 ? (u > c('do') ? null : 'outer') : u > c('mantle') ? 'mantle' : u > c('crust') ? 'crust' : null, hlk: 0.8 });
  // the matches, in the middle
  const rows = [['crust', 'CRUST', '= CHHILKA', c('crust'), 0.985, 250], ['mantle', 'MANTLE', '= SAFED HISSA', c('mantle'), 0.75, 360],
                ['outer', 'CORE', '= ZARDI', c('core'), 0.3, 470]];
  for (const [L, name, sub, a, f, ly] of rows) {
    if (u < a) continue;
    const [px, py] = EI.at(ex, ey, er, f, -Math.PI * 0.75), split = L === 'outer' && u > c('do');
    if (!split) EI.callout(px, py, 990, ly, name, u, a, EC[L], { sub, size: 40, until: L === 'outer' ? c('do') : undefined });
  }
  if (u > c('do') - 0.1) {
    const [ox, oy] = EI.at(ex, ey, er, 0.4, -Math.PI * 0.8), [ix, iy] = EI.at(ex, ey, er, 0.05, -Math.PI * 0.75);
    EI.callout(ox, oy, 990, 470, 'BAHARI CORE', u, c('do') - 0.05, EC.outer, { size: 38 });
    EI.callout(ix, iy, 990, 570, 'ANDAR KA CORE', u, c('do') + 0.35, EC.inner, { size: 38 });
  }
  if (u > l4) {
    ['crust', 'mantle', 'outer', 'inner'].forEach((L, i) => {
      const y = [250, 360, 470, 570][i], k = LK.pop(u, c('chaar') - 0.1 + i * 0.15, 0.4);
      if (k > 0.01) { ctx.save(); ctx.translate(760, y); ctx.scale(k, k); circle(0, 0, 30, EC[L]); text(String(i + 1), 0, 3, { font: '400 40px Anton', fill: C.ink }); ctx.restore(); }
    });
    chip('4 PARTEN!', 990, 720, u, c('chaar') + 0.4, { bg: C.yellow, fg: C.ink, size: 60, rot: -0.03 });
  }
};

// ======================================================================= dig 1 (style: the camera tilts down from the fields into the ground)
S.dig1 = (u, sc, t) => {
  const d = LK.dur(sc), c = (w) => EI.cue('dig1', w);
  const off = 760 * ease((u - 0.25) / 1.4), gy = 1080 - off;
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  LK.camera('fields', u, d, [[0.5, 0.5, 1.0], [0.5, 0.58, 1.06]], [0, -off, W, H]);
  ctx.drawImage(EI.ground(W, 1500, 4), 0, gy - 10);
  const g = ctx.createLinearGradient(0, gy - 30, 0, gy + 40); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = g; ctx.fillRect(0, gy - 30, W, 70);
  const cx = 1080;
  LK.slam('CRUST', cx, 600, u, c('crust') - 0.1, { font: '400 210px Anton', fill: EC.crust, ls: '10px' });
  text('PEHLI PARAT', cx, 745, { font: '800 46px Poppins', ls: '8px', fill: '#FFFFFF', shadow: 16, alpha: LK.fin(u, c('crust') + 0.3) });
  if (u > c('hum') - 0.2) {
    const k = LK.pop(u, c('hum') - 0.2, 0.45), y = gy - 70;
    ctx.save(); ctx.translate(1560, y); ctx.scale(k, k);
    ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.moveTo(0, 40); ctx.lineTo(-22, 0); ctx.arc(0, -8, 24, Math.PI * 0.85, Math.PI * 0.15); ctx.closePath(); ctx.fill();
    circle(0, -8, 9, C.ink); ctx.restore();
    EI.pill('HUM YAHAN RAHTE HAIN!', 1560, y - 90, u, c('hum'), { size: 36, col: C.yellow });
  }
};

// ======================================================================= crust: mountains, plains, rivers, sea; how thick
S.crust = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EI.cue('crust', w, n);
  const l2 = c('line2') - 0.25, aA = 1 - clamp((u - l2) / 0.35), aB = clamp((u - l2) / 0.35);
  EI.bg(t, { heat: 0.5 });
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    const tiles = [['himalaya', 'PAHAAD', c('pahaad'), [0.62, 0.42, 1.3]], ['fields', 'MAIDAAN', c('maidaan'), [0.5, 0.5, 1.0]],
                   ['river', 'NADIYAAN', c('nadiyaan'), [0.5, 0.6, 1.0]], ['ocean', 'SAMUNDAR', c('samundar'), [0.5, 0.7, 1.15]]];
    tiles.forEach(([key, name, a, cam], i) => {
      const k = LK.pop(u, a - 0.15, 0.45);
      if (k <= 0.01) return;
      const x = 300 + i * 390, y = 250, w = 360, h = 400;
      ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); ctx.translate(-x - w / 2, -y - h / 2);
      EI.framePhoto(key, [x, y, w, h], u - a, 4, [cam, [cam[0], cam[1] - 0.03, cam[2] * 1.08]], { line: LK.rgba(EC.crust, 0.9) });
      ctx.restore();
      EI.pill(name, x + w / 2, y + h + 60, u, a, { size: 36, col: EC.crust });
    });
    chip('SAB CRUST PAR!', 1075, 160, u, c('sab') - 0.1, { bg: EC.crust, fg: C.ink, size: 54, rot: -0.02 });
    ctx.restore();
  }
  if (aB > 0.01) {
    ctx.save(); ctx.globalAlpha *= aB;
    const x0 = 290, x1 = 1850, sea = 330, land = 420, mid = 1020, pk = 1480;
    // mantle glow under everything
    const mg = ctx.createLinearGradient(0, 480, 0, 880); mg.addColorStop(0, '#B8431A'); mg.addColorStop(1, '#FF8A2A');
    ctx.fillStyle = mg; ctx.beginPath(); ctx.roundRect(x0, 300, x1 - x0, 570, 24); ctx.fill();
    // the crust: thin under the sea, thick under the land, a deep root under the mountain
    const crustBot = (x) => x < mid ? 470 : 600 + 230 * Math.exp(-(((x - pk) / 190) ** 2));
    const top = (x) => x < mid ? 430 : land - 250 * Math.exp(-(((x - pk) / 150) ** 2)) * (1 - 0.1 * Math.sin(x * 0.05));
    ctx.save(); ctx.beginPath(); ctx.roundRect(x0, 120, x1 - x0, 750, 24); ctx.clip();
    ctx.fillStyle = '#7A5434'; ctx.beginPath(); ctx.moveTo(x0, top(x0));
    for (let x = x0; x <= x1; x += 10) ctx.lineTo(x, top(x));
    for (let x = x1; x >= x0; x -= 10) ctx.lineTo(x, crustBot(x));
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha *= 0.5; ctx.drawImage(EI.noiseTex(9, 512, 300, ['#3E2716', '#A07A55', '#5A3A22'], 4, 14), x0, 300, x1 - x0, 600); ctx.globalAlpha /= 0.5;
    // sea water and the snowy peak
    const wg = ctx.createLinearGradient(0, sea, 0, 430); wg.addColorStop(0, '#2C7FD0'); wg.addColorStop(1, '#0E3E78');
    ctx.fillStyle = wg; ctx.fillRect(x0, sea, mid - x0, 430 - sea);
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath();
    for (let x = pk - 90; x <= pk + 90; x += 6) { const y = top(x); x === pk - 90 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4F8A3A'; ctx.fillRect(mid, land - 6, pk - 260 - mid, 8); ctx.fillRect(pk + 260, land - 6, x1 - pk - 260, 8);
    ctx.restore();
    text('SAMUNDAR', 650, 375, { font: '800 34px Poppins', ls: '4px', fill: '#CFE8FF' });
    text('MANTLE', 1100, 800, { font: '400 54px Anton', ls: '6px', fill: 'rgba(255,240,220,0.75)' });
    // the measures
    const m1 = LK.fin(u, c('5') - 0.2), m2 = LK.fin(u, c('70') - 0.3);
    if (m1 > 0.01) {
      ctx.save(); ctx.globalAlpha *= m1; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(820, 430); ctx.lineTo(820, 470); ctx.moveTo(800, 430); ctx.lineTo(840, 430); ctx.moveTo(800, 470); ctx.lineTo(840, 470); ctx.stroke(); ctx.restore();
      EI.pill('5 SE 10 KM', 620, 560, u, c('5') - 0.2, { size: 44, col: '#4FC3F7' });
    }
    if (m2 > 0.01) {
      ctx.save(); ctx.globalAlpha *= m2; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4;
      const ya = top(pk) + 8, yb = crustBot(pk) - 6;   // through the mountain, peak to root
      ctx.beginPath(); ctx.moveTo(pk, ya); ctx.lineTo(pk, yb); ctx.moveTo(pk - 20, ya); ctx.lineTo(pk + 20, ya); ctx.moveTo(pk - 20, yb); ctx.lineTo(pk + 20, yb); ctx.stroke(); ctx.restore();
      EI.pill('70 KM TAK!', 1250, 690, u, c('70') - 0.3, { size: 48, col: EC.crust });
    }
    EI.pill('PAHAAD', pk, 140, u, c('pahaadon') - 0.2, { size: 34, col: '#FFFFFF' });
    ctx.restore();
  }
};

// ======================================================================= thin: as thin as an apple's skin
S.thin = (u, sc, t) => {
  const d = LK.dur(sc), c = (w) => EI.cue('thin', w);
  const l2 = c('line2') - 0.25, aA = 1 - clamp((u - l2) / 0.3), aB = clamp((u - l2) / 0.3);
  EI.bg(t, { heat: 0.5 });
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    LK.slam('70 KM', 1060, 450, u, 0.1, { font: '400 300px Anton', fill: EC.crust, ls: '6px' });
    chip('BAHUT ZYAADA?', 1060, 700, u, c('bahut') - 0.1, { bg: C.yellow, fg: C.ink, size: 60, rot: 0.03 });
    ctx.restore();
  }
  if (aB > 0.01) {
    const ub = u - l2;
    ctx.save(); ctx.globalAlpha *= aB;
    // the apple and its skin
    const ak = LK.pop(ub, 0.0, 0.5);
    ctx.save(); ctx.translate(640, 470); ctx.scale(ak, ak);
    EI.discPhoto('apple', 0, 0, 260, 0.5, 0.52, 1.02, { ring: '#E53935' });
    ctx.restore();
    // the Earth with its crust lit up, drawn at its real thinness
    const ex = 1490, ey = 470, er = 260;
    EI.earthCut(ex, ey, er, t, { open: 0 });
    const lit = LK.fin(u, c('crust') - 0.1, 0.4);
    if (lit > 0.01) {
      ctx.save(); ctx.globalAlpha *= lit; ctx.shadowColor = EC.crust; ctx.shadowBlur = 20;
      ctx.strokeStyle = '#FFE0B8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(ex, ey, er - 2, 0, TAU); ctx.stroke(); ctx.restore();
    }
    const sk = LK.fin(u, c('seb') - 0.1, 0.4);
    if (sk > 0.01) {
      ctx.save(); ctx.globalAlpha *= sk; ctx.shadowColor = '#FF5252'; ctx.shadowBlur = 20;
      ctx.strokeStyle = '#FFCDD2'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(640, 470, 236, -2.6, 0.4); ctx.stroke(); ctx.restore();
    }
    EI.pill('SEB KA CHHILKA', 640, 800, u, c('seb') - 0.1, { size: 40, col: '#FF6B6B' });
    EI.pill('CRUST', ex, 800, u, c('crust') - 0.1, { size: 40, col: EC.crust });
    text('=', 1065, 470, { font: '400 150px Anton', fill: '#FFFFFF', alpha: LK.fin(u, c('seb') + 0.2), stroke: '#000', lw: 8 });
    chip('ITNI PATLI!', 1065, 200, u, c('patli') - 0.1, { bg: C.yellow, fg: C.ink, size: 62, rot: -0.04 });
    ctx.restore();
  }
};

// ======================================================================= dig 2 (style: a big "?" close up, then the camera pulls out to a drill)
S.dig2 = (u, sc, t) => {
  const d = LK.dur(sc), c = (w) => EI.cue('dig2', w), go = c('chalo') - 0.15;
  EI.bg(t, { heat: 0.9 });
  const qa = 1 - clamp((u - go) / 0.4);
  if (qa > 0.01) {
    const z = lerp(2.6, 1, easeOut(u / 0.7));
    ctx.save(); ctx.globalAlpha *= qa; ctx.translate(1080, 470); ctx.scale(z, z);
    LK.glow(0, 0, 420, '#FF7A2F', 0.4);
    text('?', 0, 20, { font: '400 520px Anton', fill: C.yellow, stroke: '#000', lw: 14, shadow: 30 });
    ctx.restore();
    LK.slam('AUR NEECHE KYA HOGA?', 1080, 820, u, 0.25, { font: '400 92px Anton', ls: '2px', alpha: qa });
  }
  const pa = clamp((u - go) / 0.4);
  if (pa > 0.01) {
    const up = u - go, z = lerp(1.5, 1, easeOut(up / 0.8));
    ctx.save(); ctx.globalAlpha *= pa; ctx.translate(1080, 540); ctx.scale(z, z); ctx.translate(-1080, -540);
    const cb = 430;                                   // crust bottom
    const mg = ctx.createLinearGradient(0, cb, 0, H); mg.addColorStop(0, '#C9461B'); mg.addColorStop(1, '#FF9A2E');
    ctx.fillStyle = mg; ctx.fillRect(260, cb, W, H);
    ctx.globalAlpha *= 0.4; ctx.drawImage(EI.noiseTex(7, 512, 420, ['#7A1E08', '#5A1606', '#B5401A'], 6, 26), 260, cb, W - 260, H - cb); ctx.globalAlpha /= 0.4;
    ctx.drawImage(EI.ground(W, 1500, 5), 0, 600, W, 400, 260, 100, W - 260, cb - 100);
    ctx.strokeStyle = '#2A1408'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(260, cb); ctx.lineTo(W, cb); ctx.stroke();
    LK.glow(1080, cb + 60, 500, '#FF6A1F', 0.3 + 0.2 * clamp((up - 1) / 0.5));
    const tipY = lerp(140, 640, ease(up / Math.max(0.8, d - go - 0.4)));
    ctx.save(); ctx.beginPath(); ctx.rect(260, 0, W, H); ctx.clip();
    ctx.fillStyle = 'rgba(12,6,3,0.9)'; ctx.fillRect(1080 - 46, 100, 92, Math.min(tipY, cb) - 130);
    EI.drill(1080, tipY, 1.0, t);
    ctx.restore();
    const cross = go + (cb - 140) / 500 * Math.max(0.8, d - go - 0.4) * 0.7;
    EI.sparks(1080, cb, u, cross, 36, '#FFD27A', 1.2);
    text('CRUST', 1500, 270, { font: '400 70px Anton', ls: '6px', fill: EC.crust, stroke: '#000', lw: 8, alpha: LK.fin(up, 0.3) });
    LK.slam('MANTLE', 1500, 640, u, c('paar') - 0.1, { font: '400 110px Anton', fill: '#FFF0D8', ls: '6px' });
    ctx.restore();
  }
};

// ======================================================================= mantle: the thickest layer, hot solid rock that creeps
S.mantle = (u, sc, t) => {
  const d = LK.dur(sc), c = (w) => EI.cue('mantle', w);
  EI.bg(t, { heat: 1 });
  const ex = 1240, ey = 520, er = 330, a0 = -Math.PI, flow = 0.4 + 2.2 * LK.fin(u, c('khisakti') - 0.3, 0.6);
  EI.earthCut(ex, ey, er, t, { open: ease(u / 0.6) * 1, a0, span: Math.PI / 2, hl: 'mantle', hlk: LK.fin(u, 0.4, 0.5), flow });
  // convection loops in the mantle wedge
  const ca = LK.fin(u, c('dheere') - 0.3, 0.5);
  if (ca > 0.01) {
    ctx.save(); ctx.globalAlpha *= ca; ctx.strokeStyle = 'rgba(255,240,210,0.85)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.setLineDash([22, 18]); ctx.lineDashOffset = -t * 30;
    for (const an of [-Math.PI * 0.88, -Math.PI * 0.62]) {
      const [lx, ly] = EI.at(ex, ey, er, 0.75, an);
      ctx.save(); ctx.translate(lx, ly); ctx.rotate(an + Math.PI / 2);
      ctx.beginPath(); ctx.ellipse(0, 0, 62, 34, 0, 0, TAU); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }
  // the thickness, along the left cut face
  const mq = ease((u - c('2900') + 0.3) / 0.6);
  if (mq > 0.01) {
    const xa = ex - er * EI.RAD.mantle, xb = ex - er * EI.RAD.outer, y = ey + 26;
    ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.globalAlpha *= mq;
    ctx.beginPath(); ctx.moveTo(xa, y); ctx.lineTo(lerp(xa, xb, mq), y); ctx.moveTo(xa, y - 14); ctx.lineTo(xa, y + 14); ctx.moveTo(xb, y - 14); ctx.lineTo(xb, y + 14); ctx.stroke(); ctx.restore();
    EI.pill('2,900 KM', (xa + xb) / 2, y + 62, u, c('2900') - 0.1, { size: 36, col: EC.mantle });
  }
  LK.slam('MANTLE', 560, 250, u, c('mantle') - 0.1, { font: '400 150px Anton', fill: EC.mantle, ls: '8px' });
  EI.pill('SABSE MOTI PARAT', 560, 390, u, c('sabse') - 0.1, { size: 42, col: EC.mantle });
  EI.pill('GARAM + THOS CHATTANEN', 560, 540, u, c('garam') - 0.1, { size: 40, col: '#FFD27A' });
  EI.pill('BAHUT DHEERE KHISAKTI', 560, 660, u, c('dheere') - 0.1, { size: 40, col: '#FFFFFF' });
};

// ======================================================================= magma: in places the rock melts
S.magma = (u, sc, t) => {
  const d = LK.dur(sc), c = (w) => EI.cue('magma', w);
  EI.bg(t, { heat: 1 });
  // the cross-section: crust on top, mantle below, glowing pockets of melt rising
  const bx = 290, by = 150, bw = 760, bh = 700;
  ctx.save(); ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 26); ctx.clip();
  const mg = ctx.createLinearGradient(0, by, 0, by + bh); mg.addColorStop(0, '#A23214'); mg.addColorStop(1, '#F07A28');
  ctx.fillStyle = mg; ctx.fillRect(bx, by, bw, bh);
  ctx.globalAlpha = 0.45; ctx.drawImage(EI.noiseTex(7, 512, 420, ['#7A1E08', '#5A1606', '#B5401A'], 6, 26), bx, by, bw, bh); ctx.globalAlpha = 1;
  ctx.drawImage(EI.ground(W, 1500, 6), 0, 700, bw, 260, bx, by, bw, 260);
  const melt = LK.fin(u, c('pighal') - 0.4, 1.0);
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const R = rng(4);
  for (let i = 0; i < 7; i++) {
    const x = bx + 80 + R() * (bw - 160), r = 26 + R() * 34, sp = 30 + R() * 30, y = by + bh + 40 - ((u * sp + R() * 500) % (bh - 160));
    LK.glow(x, y, r * 2.4, '#FFB13B', 0.55 * melt);
    ctx.globalAlpha = melt; ctx.fillStyle = '#FFD45A'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.8, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
  }
  ctx.restore();
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 26); ctx.stroke(); ctx.restore();
  text('CRUST', bx + bw / 2, by + 60, { font: '400 50px Anton', ls: '6px', fill: EC.crust, stroke: '#000', lw: 6 });
  text('MANTLE', bx + bw / 2, by + bh - 60, { font: '400 50px Anton', ls: '6px', fill: '#FFF0D8', stroke: '#000', lw: 6 });
  // a real photo of molten rock
  const pa = c('pighli') - 0.2, pk = LK.pop(u, pa, 0.5);
  if (pk > 0.01) {
    ctx.save(); ctx.translate(1460, 470); ctx.scale(pk, pk); ctx.translate(-1460, -470);
    EI.framePhoto('pahoehoe', [1110, 180, 700, 520], u - pa, d - pa, [[0.45, 0.55, 1.0], [0.5, 0.52, 1.12]], { line: '#FFB13B' });
    ctx.restore();
    text('PIGHLI CHATTAN, AISI DIKHTI HAI', 1460, 745, { font: '700 28px Poppins', ls: '2px', fill: 'rgba(255,255,255,0.85)', alpha: LK.fin(u, pa + 0.3) });
  }
  LK.slam('MAGMA!', 1460, 140, u, c('magma') - 0.1, { font: '400 120px Anton', fill: '#FFC14D', ls: '8px' });
};

// ======================================================================= dig 3 (style: zoom into the cut-away towards the core, then an iris)
S.dig3 = (u, sc, t) => {
  const d = LK.dur(sc), c = (w) => EI.cue('dig3', w);
  EI.bg(t, { heat: 1.2 });
  const ex = 1080, ey = 540, er = 380, [fx, fy] = EI.at(ex, ey, er, 0.42, -Math.PI * 0.75);
  const z = lerp(1, 7, easeIn(clamp((u - 0.5) / Math.max(1, d - 0.8))));
  ctx.save(); ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy);
  EI.earthCut(ex, ey, er, t, { open: 1, a0: -Math.PI, span: Math.PI / 2, flow: 1.5 });
  ctx.restore();
  LK.glow(fx, fy, 900, '#FFB52E', 0.35 * clamp(z / 5));
  // heat rising: a thermometer
  const th = ease((u - c('garmi') + 0.2) / 1.2), tx = 1750, ty0 = 230, ty1 = 760;
  ctx.save(); ctx.globalAlpha *= LK.fin(u, c('garmi') - 0.5, 0.4);
  LK.panel(tx - 50, ty0 - 40, 100, ty1 - ty0 + 120, 1, { r: 50, fill: 'rgba(8,6,10,0.7)' });
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.roundRect(tx - 16, ty0, 32, ty1 - ty0, 16); ctx.fill();
  ctx.fillStyle = '#FF3B3B'; ctx.beginPath(); ctx.roundRect(tx - 16, lerp(ty1, ty0 + 20, th), 32, ty1 - lerp(ty1, ty0 + 20, th), 16); ctx.fill();
  circle(tx, ty1 + 36, 40, '#FF3B3B');
  ctx.restore();
  EI.pill('GARMI BADHI!', 1570, 150, u, c('badh') - 0.15, { size: 38, col: '#FF6B6B' });
  LK.slam('AUR NEECHE?', 760, 170, u, 0.15, { font: '400 110px Anton', ls: '3px', until: d - 0.6 });
  // the iris that opens on the molten core
  const ir = clamp((u - (d - 0.55)) / 0.5);
  if (ir > 0) { ctx.save(); ctx.beginPath(); ctx.arc(W / 2, H / 2, 1200 * easeIn(ir), 0, TAU); ctx.fillStyle = '#FFB52E'; ctx.fill(); ctx.restore(); }
};

// a full frame of moving molten metal (outer core); a = alpha
function moltenSea(t, a = 1, speed = 1) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#E07A10'); g.addColorStop(0.5, '#FFB52E'); g.addColorStop(1, '#D86A0C');
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha *= 0.35; ctx.globalCompositeOperation = 'multiply';
  const tx = EI.noiseTex(12, 512, 260, ['#B44E08', '#C8600C', '#8E3A06'], 14, 60);
  const ox = (t * 60 * speed) % 960;
  ctx.drawImage(tx, -ox, 0, 960, H); ctx.drawImage(tx, 960 - ox, 0, 960, H); ctx.drawImage(tx, 1920 - ox, 0, 960, H);
  ctx.globalAlpha /= 0.35; ctx.globalCompositeOperation = 'lighter';
  for (let k = 0; k < 16; k++) {
    const y0 = 60 + k * 64, ph = t * (0.9 + 0.13 * (k % 5)) * speed + k * 1.3;
    ctx.strokeStyle = `rgba(255,240,190,${0.18 + 0.1 * Math.sin(k)})`; ctx.lineWidth = 3 + (k % 3) * 2;
    ctx.beginPath();
    for (let x = -40; x <= W + 40; x += 30) { const y = y0 + 22 * Math.sin(x * 0.006 + ph) + 10 * Math.sin(x * 0.017 - ph * 1.3); x < -30 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
    ctx.stroke();
  }
  ctx.restore();
}

// ======================================================================= outer core: a sea of liquid iron and nickel, always moving
S.outer = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EI.cue('outer', w, n);
  const l3 = c('line3') - 0.25;
  moltenSea(t, 1, 1 + 1.5 * LK.fin(u, c('ghoomta') - 0.3, 0.6));
  ctx.fillStyle = 'rgba(40,10,0,0.35)'; ctx.fillRect(0, 0, W, H);
  const fl = 1 - clamp((u - 0.4) / 0.5);
  if (fl > 0) { ctx.fillStyle = `rgba(255,181,46,${fl})`; ctx.fillRect(0, 0, W, H); }
  EI.earthCut(1640, 340, 170, t, { open: 1, a0: -Math.PI, span: Math.PI / 2, hl: 'outer', hlk: 0.9, flow: 2 });
  LK.slam('BAHARI CORE', 960, 230, u, c('bahari') - 0.1, { font: '400 150px Anton', fill: '#FFFFFF', ls: '6px' });
  EI.pill('PIGHLI DHAATU KA SAMUNDAR', 960, 375, u, c('pighli') - 0.1, { size: 42, col: EC.outer });
  // iron and nickel, as element tiles
  const ta = 1 - clamp((u - l3) / 0.35);
  if (ta > 0.01) {
    ctx.save(); ctx.globalAlpha *= ta;
    [['Fe', 'LOHA', c('loha'), 620], ['Ni', 'NICKEL', c('nickel'), 900]].forEach(([sym, name, a, x]) => {
      const k = LK.pop(u, a - 0.15, 0.45);
      if (k <= 0.01) return;
      ctx.save(); ctx.translate(x, 590); ctx.scale(k, k);
      LK.panel(-110, -110, 220, 220, 1, { r: 22, fill: 'rgba(25,20,30,0.88)', line: '#E0E6EE', lw: 4 });
      text(sym, 0, -14, { font: '400 110px Anton', fill: '#E0E6EE' });
      text(name, 0, 72, { font: '800 30px Poppins', fill: EC.outer, ls: '2px' });
      ctx.restore();
    });
    EI.pill('2,200 KM MOTI', 1300, 590, u, c('2200') - 0.15, { size: 44, col: EC.outer });
    ctx.restore();
  }
  // always swirling: a ring of arrows; remember it
  const sa = clamp((u - l3) / 0.35);
  if (sa > 0.01) {
    ctx.save(); ctx.globalAlpha *= sa; ctx.translate(960, 600); ctx.rotate(t * 1.6);
    ctx.strokeStyle = '#FFFFFF'; ctx.fillStyle = '#FFFFFF'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    for (let k = 0; k < 3; k++) {
      ctx.rotate(TAU / 3);
      ctx.beginPath(); ctx.arc(0, 0, 150, 0.15, 1.75); ctx.stroke();
      ctx.save(); ctx.rotate(1.75); ctx.translate(150, 0); ctx.beginPath(); ctx.moveTo(-26, -6); ctx.lineTo(26, -6); ctx.lineTo(0, 30); ctx.closePath(); ctx.fill(); ctx.restore();
    }
    ctx.restore();
    text('GHOOMTA REHTA HAI', 960, 600, { font: '400 44px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: sa, ls: '2px' });
    chip('YAAD RAKHNA!', 960, 820, u, c('yaad') - 0.1, { bg: C.yellow, fg: C.ink, size: 56, rot: -0.03 });
  }
};

// ======================================================================= dig 4 (style: a fast tunnel, then a white flash)
S.dig4 = (u, sc, t) => {
  const d = LK.dur(sc), c = (w) => EI.cue('dig4', w);
  moltenSea(t, 1, 3);
  const cx = 1080, cy = 520, sp = 0.6 + 2.2 * easeIn(u / d);
  ctx.save(); ctx.globalCompositeOperation = 'source-over';
  for (let k = 0; k < 16; k++) {
    const z = ((u * sp + k / 16) % 1), r = 30 / Math.max(0.04, 1.05 - z);
    ctx.strokeStyle = `rgba(${Math.round(lerp(255, 120, z))},${Math.round(lerp(240, 40, z))},${Math.round(lerp(200, 0, z))},${0.75 * z})`;
    ctx.lineWidth = 6 + 40 * z * z;
    ctx.beginPath(); ctx.ellipse(cx, cy, r * 1.35, r, 0, 0, TAU); ctx.stroke();
  }
  ctx.restore();
  LK.glow(cx, cy, 260 + 500 * easeIn(u / d), '#FFFFFF', 0.85);
  LK.slam('BILKUL BEECH MEIN?', cx, 190, u, c('bilkul') - 0.15, { font: '400 110px Anton', ls: '3px', until: d - 0.5 });
  EI.flash(clamp((u - (d - 0.45)) / 0.4));
};

// a glowing ball of solid iron and nickel (the inner core)
function innerBall(x, y, r, t, a = 1) {
  if (a <= 0.01 || r < 1) return;
  ctx.save(); ctx.globalAlpha *= a;
  LK.glow(x, y, r * 2.4, '#FFE27A', 0.55);
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.5, '#FFF3B0'); g.addColorStop(0.85, '#FFC94A'); g.addColorStop(1, '#F59A1C');
  circle(x, y, r, g);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();      // crystal facets, faint
  ctx.strokeStyle = 'rgba(200,120,20,0.28)'; ctx.lineWidth = 3;
  const R = rng(17);
  for (let i = 0; i < 14; i++) { const a0 = R() * TAU, a1 = a0 + 1 + R() * 2; ctx.beginPath(); ctx.moveTo(x + Math.cos(a0) * r, y + Math.sin(a0) * r); ctx.lineTo(x + Math.cos(a1) * r * 0.3 + (R() - 0.5) * 30, y + Math.sin(a1) * r * 0.3); ctx.stroke(); }
  ctx.restore();
  ctx.restore();
}

// ======================================================================= inner core: a solid ball, as hot as the Sun's surface, squeezed solid; the centre
S.inner = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EI.cue('inner', w, n);
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.25, l4 = c('line4') - 0.25;
  EI.bg(t, { heat: 1.3 });
  const aA = 1 - clamp((u - l3) / 0.35), aB = EI.part(u, l3, l4), aC = clamp((u - l4) / 0.35);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    innerBall(870, 480, 210 * LK.pop(u, 0.15, 0.6), t);
    LK.slam('ANDAR KA CORE', 870, 175, u, 0.3, { font: '400 110px Anton', fill: EC.inner, ls: '4px' });
    EI.pill('THOS GEND', 870, 790, u, c('thos') - 0.1, { size: 42, col: EC.inner, until: l2 });
    const sa = l2;
    if (u > sa - 0.1) {
      const k = easeOut((u - sa + 0.1) / 0.6);
      LK.glow(1540, 480, 380, '#FF9A2E', 0.4 * k);
      LK.cutDraw('sun', 1540 + (1 - k) * 300, 480, 420, { alpha: k });
      text('≈', 1210, 470, { font: '400 160px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8, alpha: LK.fin(u, c('satah') - 0.2) });
      EI.pill('SURAJ KI SATAH', 1540, 790, u, c('suraj') - 0.05, { size: 40, col: '#FFB13B' });
      EI.pill('LAGBHAG 5,200 °C', 870, 790, u, c('garam') - 0.1, { size: 42, col: '#FF6B6B' });
    }
    ctx.restore();
  }
  if (aB > 0.01) {
    ctx.save(); ctx.globalAlpha *= aB;
    innerBall(1080, 500, 200, t);
    const pq = LK.fin(u, c('kyunki') - 0.2, 0.4);
    for (let i = 0; i < 8; i++) {
      const an = i * TAU / 8 + 0.2, pul = 18 * Math.sin(t * 6 + i);
      const r0 = 470 + pul, r0y = 290 + pul * 0.6, r1 = 258 + pul * 0.5;   // an oval, so no arrow reaches the labels or the captions
      EI.arrow(1080 + Math.cos(an) * r0, 500 + Math.sin(an) * r0y, 1080 + Math.cos(an) * r1, 500 + Math.sin(an) * r1, pq, '#FFFFFF', 13);
    }
    chip('PIGHALTA NAHI!', 1080, 112, u, c('pighalta') - 0.1, { bg: C.yellow, fg: C.ink, size: 54, rot: -0.03 });
    EI.pill('BAHUT ZYAADA DABAAV', 610, 795, u, c('dabaati') - 0.15, { size: 42, col: '#FFFFFF' });
    ctx.restore();
  }
  if (aC > 0.01) {
    ctx.save(); ctx.globalAlpha *= aC;
    const ex = 1180, ey = 500, er = 340, an = -Math.PI * 0.75;
    EI.earthCut(ex, ey, er, t, { open: 1, a0: -Math.PI, span: Math.PI / 2, hl: 'inner', hlk: 0.4 });
    const [sx, sy] = EI.at(ex, ey, er, 1, an), q = ease((u - l4) / 1.0);
    ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.setLineDash([16, 12]);
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(lerp(sx, ex, q), lerp(sy, ey, q)); ctx.stroke(); ctx.restore();
    if (q > 0.97) { circle(ex, ey, 16 + 4 * Math.sin(t * 6), '#FFFFFF'); LK.rays(ex, ey, 520, u, l4 + 1.0, '#FFF2A8', 0.2); }
    EI.sparks(ex, ey, u, l4 + 1.0, 40, '#FFF2A8', 2.4);
    LK.slam('CENTRE!', 560, 330, u, c('centre') - 0.1, { font: '400 150px Anton', fill: C.yellow, ls: '6px' });
    EI.pill('HUM PAHUNCH GAYE!', 560, 480, u, c('pahunch') + 0.2, { size: 42, col: C.yellow });
    ctx.restore();
  }
  EI.flash(1 - clamp(u / 0.45));
};

// ---------------------------------------------------------------------- shared bits for the later chapters
// a quadratic curve p0 -> (control c) -> p2, drawn out to fraction q; returns the end point reached
function bez(p0, c, p2, q) {
  if (q <= 0.001) return p0;
  const pt = (s) => [(1 - s) * (1 - s) * p0[0] + 2 * (1 - s) * s * c[0] + s * s * p2[0], (1 - s) * (1 - s) * p0[1] + 2 * (1 - s) * s * c[1] + s * s * p2[1]];
  ctx.beginPath(); ctx.moveTo(p0[0], p0[1]);
  const m = Math.max(2, Math.round(40 * clamp(q)));
  for (let i = 1; i <= m; i++) { const p = pt(clamp(q) * i / m); ctx.lineTo(p[0], p[1]); }
  ctx.stroke();
  return pt(clamp(q));
}
// a polyline drawn out to fraction q of its length; returns the end point
function polyTo(pts, q) {
  let L = 0; const seg = [];
  for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
  let left = L * clamp(q); ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); let end = pts[0];
  for (let i = 1; i < pts.length && left > 0; i++) {
    const k = Math.min(1, left / seg[i - 1]); end = [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)];
    ctx.lineTo(end[0], end[1]); left -= seg[i - 1];
  }
  ctx.stroke();
  return end;
}
// a seismograph screen: box x, y, w, h; the trace scrolls; spikes (seconds of t) make big wiggles
function seismo(x, y, w, h, t, a = 1, spikes = [], o = {}) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  LK.panel(x, y, w, h, 1, { fill: 'rgba(6,12,10,0.9)', r: 18, line: 'rgba(120,255,190,0.5)', lw: 3 });
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.clip();
  ctx.strokeStyle = 'rgba(120,255,190,0.12)'; ctx.lineWidth = 2;
  for (let gx = x + ((-t * 80) % 40 + 40) % 40; gx < x + w; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke(); }
  for (let gy = y + 20; gy < y + h; gy += 40) { ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke(); }
  const cy = y + h / 2, px = 0.75;      // the pen sits at 75% of the width; the paper moves left at 200 px/s
  ctx.strokeStyle = o.col || '#7CFFB8'; ctx.lineWidth = 3; ctx.beginPath();
  for (let xx = x; xx <= x + w * px; xx += 3) {
    const tt = t - (x + w * px - xx) / 200;
    let amp = 3 + 2 * Math.sin(tt * 13);
    for (const s of spikes) if (tt > s) amp += (h * 0.42) * Math.exp(-(tt - s) * 1.6) * (tt - s < 0.05 ? (tt - s) / 0.05 : 1);
    const yy = cy + amp * Math.sin(tt * 47) * Math.sin(tt * 7.3 + 1);
    xx === x ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy);
  }
  ctx.stroke();
  circle(x + w * px, cy, 7, '#FFFFFF');
  ctx.restore();
  if (o.label) text(o.label, x + w / 2, y - 26, { font: '800 26px Poppins', ls: '3px', fill: 'rgba(160,255,210,0.9)', alpha: a });
}

// ======================================================================= waves: earthquake waves show the inside, like an X-ray
S.waves = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EI.cue('waves', w, n);
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.2, l4 = c('line4') - 0.2;
  EI.bg(t, { heat: 0.45 });
  const X = 690, Y = 490, R = 360, QA = -Math.PI / 2, Q = [X, Y - R];
  const P = (deg, f = 1) => { const a = QA + deg * Math.PI / 180; return [X + R * f * Math.cos(a), Y + R * f * Math.sin(a)]; };
  EI.earthCut(X, Y, R, t, { full: true, flow: 0.6 });
  const xr = LK.fin(u, c('xray') - 0.25, 0.5);
  if (xr > 0.01) {      // the X-ray look: blue, with a scan line
    ctx.save(); ctx.beginPath(); ctx.arc(X, Y, R, 0, TAU); ctx.clip();
    ctx.globalCompositeOperation = 'color'; ctx.fillStyle = `rgba(79,195,247,${0.9 * xr})`; ctx.fillRect(X - R, Y - R, 2 * R, 2 * R);
    ctx.globalCompositeOperation = 'screen';
    const sy = Y - R + ((u - c('xray')) * 420 % (2 * R + 80)) - 40;
    const g = ctx.createLinearGradient(0, sy - 40, 0, sy + 40); g.addColorStop(0, 'rgba(160,230,255,0)'); g.addColorStop(0.5, `rgba(200,245,255,${0.7 * xr})`); g.addColorStop(1, 'rgba(160,230,255,0)');
    ctx.fillStyle = g; ctx.fillRect(X - R, sy - 40, 2 * R, 80);
    ctx.restore();
  }
  // the earthquake and its spreading waves
  const qa = c('bhookamp') - 0.1;
  if (u > qa) {
    ctx.save(); ctx.beginPath(); ctx.arc(X, Y, R, 0, TAU); ctx.clip();
    for (let k = 0; k < 4; k++) {
      const rr = ((u - qa) * 260 + k * 190) % 760;
      ctx.strokeStyle = LK.rgba('#4FC3F7', 0.55 * (1 - rr / 760) * (1 - 0.6 * clamp((u - l2) / 0.6))); ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(Q[0], Q[1], rr, 0, TAU); ctx.stroke();
    }
    ctx.restore();
    const k = LK.pop(u, qa, 0.4), s = (1 + 0.1 * Math.sin(t * 12)) * k;
    ctx.save(); ctx.translate(Q[0], Q[1]); ctx.scale(s, s);
    LK.glow(0, 0, 90, '#FF5A3C', 0.7);
    ctx.fillStyle = '#FFE14D'; ctx.strokeStyle = '#B3261E'; ctx.lineWidth = 5; ctx.beginPath();
    for (let i = 0; i < 16; i++) { const a = i * TAU / 16, rr = i % 2 ? 22 : 46; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    EI.pill('BHOOKAMP', Q[0] + 250, Q[1] - 20, u, qa + 0.1, { size: 34, col: '#FF6B6B', until: l3 });
  }
  EI.pill('ZAMEEN KE ANDAR LEHREIN', 1420, 300, u, c('lehrein') - 0.1, { size: 36, col: '#4FC3F7', until: l2 });
  // P waves (blue, right side): bend through the mantle; one crosses the core and bends twice
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const rays = [[40, 0.72], [70, 0.72], [96, 0.72]], ends = [];
  const pq = (i) => ease((u - l2 - i * 0.35) / 1.1);
  rays.forEach(([dg, k], i) => {
    const p2 = P(dg), m = QA + dg / 2 * Math.PI / 180, cc = Math.cos(dg / 2 * Math.PI / 180) * R * k;
    ctx.strokeStyle = '#4FC3F7'; ctx.lineWidth = 7; ctx.setLineDash([]);
    const e = bez(Q, [X + cc * Math.cos(m), Y + cc * Math.sin(m)], p2, pq(i));
    if (pq(i) > 0.01 && pq(i) < 1) circle(e[0], e[1], 9, '#FFFFFF');
    ends.push(p2);
  });
  const mq = ease((u - c('mud') + 0.3) / 1.3);
  if (mq > 0.01) {
    ctx.strokeStyle = '#4FC3F7'; ctx.lineWidth = 7;
    const path = [Q, P(31, 0.546), P(118, 0.546), P(150)];
    const e = polyTo(path, mq); if (mq < 1) circle(e[0], e[1], 9, '#FFFFFF');
    ends.push(P(150));
    if (mq > 0.3) { ctx.save(); ctx.globalAlpha *= LK.fin(mq, 0.3); circle(...P(31, 0.546), 13, null, '#FFFFFF', 4); ctx.restore(); }
    if (mq > 0.75) { ctx.save(); ctx.globalAlpha *= LK.fin(mq, 0.75); circle(...P(118, 0.546), 13, null, '#FFFFFF', 4); ctx.restore(); }
  }
  // S waves (pink, left side): the ones that reach the liquid outer core stop there
  const sq = (i) => ease((u - l3 - i * 0.3) / 1.0);
  [[-40, 0.72], [-70, 0.72]].forEach(([dg, k], i) => {
    const m = QA + dg / 2 * Math.PI / 180, cc = Math.cos(dg / 2 * Math.PI / 180) * R * k;
    ctx.strokeStyle = '#FF7AB6'; ctx.lineWidth = 7;
    bez(Q, [X + cc * Math.cos(m), Y + cc * Math.sin(m)], P(dg), sq(i));
    ends.push(P(dg));
  });
  const stopT = c('paar') - 0.5, s3 = ease((u - stopT) / 0.8), core = P(-14, 0.546);
  if (s3 > 0.01) {
    ctx.strokeStyle = '#FF7AB6'; ctx.lineWidth = 7;
    const e = polyTo([Q, core], s3);
    if (s3 >= 1) { const k = LK.pop(u, stopT + 0.8, 0.4); ctx.save(); ctx.translate(e[0], e[1]); ctx.scale(k, k); LK.crossMark(0, 0, 0.9); ctx.restore(); }
  }
  ctx.restore();
  // what the waves tell us (right column)
  const pr = (a, b) => EI.part(u, a, b);
  if (u > l2 - 0.4 && u < l3 + 0.4) {
    ctx.save(); ctx.globalAlpha *= pr(l2, l3);
    EI.pill('HAR PARAT MEIN ALAG RAFTAAR', 1430, 330, u, c('alag') - 0.1, { size: 34, col: '#4FC3F7' });
    EI.pill('AUR MUD JAATI HAIN!', 1430, 470, u, c('mud') - 0.1, { size: 40, col: '#FFFFFF' });
    ctx.restore();
  }
  if (u > l3 - 0.4 && u < l4 + 0.4) {
    ctx.save(); ctx.globalAlpha *= pr(l3, l4);
    EI.pill('KUCH LEHREIN', 1440, 300, u, l3 + 0.2, { size: 36, col: '#FF7AB6', sub: 'PIGHLI DHAATU KE PAAR NAHI' });
    chip('BAHARI CORE = PIGHLA!', 1440, 480, u, c('isi') - 0.1, { bg: C.yellow, fg: C.ink, size: 46, rot: -0.02 });
    ctx.restore();
  }
  // stations and the recording machine
  const st = c('machines') - 0.2;
  if (u > st) {
    ends.forEach((p, i) => {
      const k = LK.pop(u, st + i * 0.08, 0.35); if (k <= 0.01) return;
      const an = Math.atan2(p[1] - Y, p[0] - X);
      ctx.save(); ctx.translate(p[0] + Math.cos(an) * 16, p[1] + Math.sin(an) * 16); ctx.rotate(an + Math.PI / 2); ctx.scale(k, k);
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(18, 10); ctx.lineTo(-18, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
    const sa = LK.fin(u, st + 0.2, 0.4);
    const s0 = Math.floor((t - 0.3) / 2.2) * 2.2 + 0.3;
    seismo(1170, 230, 560, 300, t, sa, [s0 - 2.2, s0], { label: 'LEHRON KI RECORDING' });
  }
  if (xr > 0.01) chip('PRITHVI KA X-RAY!', 1450, 690, u, c('xray') - 0.05, { bg: '#4FC3F7', fg: C.ink, size: 58, rot: -0.03 });
};

// ======================================================================= plates: the top layer is broken into big pieces that slide on the mantle
S.plates = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EI.cue('plates', w, n);
  const l2 = c('line2') - 0.25;
  const aA = 1 - clamp((u - l2) / 0.4), aB = clamp((u - l2) / 0.4);
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    const v = LK.camera('plates', u, l2 + 0.5, [[0.5, 0.48, 1.0], [0.53, 0.47, 1.08]], [0, 0, W, H]);
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(0, 0, W, H);
    // the plate edges glow one after another
    if (v) {
      const tk = c('tukdon') - 0.2;
      [[0.5, 0.42], [0.92, 0.52], [0.297, 0.425], [0.74, 0.57], [0.786, 0.289]].forEach(([fx, fy], i) => {
        const [px, py] = v.pt(fx, fy), k = LK.pop(u, tk + i * 0.18, 0.35);
        if (k > 0.01) { ctx.save(); ctx.globalAlpha *= 0.9; circle(px, py, 18 * k, '#FFFFFF', '#0B0F1A', 4); ctx.restore(); }
      });
    }
    LK.slam('PLATES!', 960, 470, u, c('plates') - 0.1, { font: '400 190px Anton', fill: C.yellow, ls: '10px' });
    EI.pill('BADE TUKDE', 960, 150, u, c('tukdon') - 0.1, { size: 44, col: EC.crust });
    ctx.restore();
  }
  if (aB > 0.01) {
    ctx.save(); ctx.globalAlpha *= aB;
    EI.bg(t, { heat: 1 });
    const top = 330, bot = 820, gap = 36 * ease((u - l2) / Math.max(1, d - l2));
    // the hot mantle with two slow loops
    const mg = ctx.createLinearGradient(0, top + 80, 0, bot); mg.addColorStop(0, '#C9461B'); mg.addColorStop(1, '#FF9A2E');
    ctx.fillStyle = mg; ctx.fillRect(140, top + 80, W - 280, bot - top - 80);
    ctx.globalAlpha *= 0.35; ctx.drawImage(EI.noiseTex(7, 512, 420, ['#7A1E08', '#5A1606', '#B5401A'], 6, 26), 140, top + 80, W - 280, bot - top - 80); ctx.globalAlpha /= 0.35;
    ctx.save(); ctx.strokeStyle = 'rgba(255,240,210,0.85)'; ctx.lineWidth = 7; ctx.setLineDash([26, 20]);
    [[620, 1], [1300, -1]].forEach(([cx, dir]) => { ctx.lineDashOffset = dir * t * 40; ctx.beginPath(); ctx.ellipse(cx, 600, 300, 130, 0, 0, TAU); ctx.stroke(); });
    ctx.restore();
    // two plates drifting apart
    const slab = (x0, x1, lab) => {
      ctx.save(); ctx.beginPath(); ctx.roundRect(x0, top, x1 - x0, 80, 10); ctx.clip();
      ctx.drawImage(EI.ground(W, 1500, 4), 0, 300, x1 - x0, 140, x0, top, x1 - x0, 80);
      ctx.restore();
      ctx.save(); ctx.strokeStyle = '#2A1408'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x0, top, x1 - x0, 80, 10); ctx.stroke(); ctx.restore();
      ctx.fillStyle = '#5E8C3A'; ctx.fillRect(x0, top - 10, x1 - x0, 12);
      text(lab, (x0 + x1) / 2, top + 42, { font: '400 46px Anton', ls: '4px', fill: '#FFFFFF', stroke: '#000', lw: 7 });
    };
    slab(140, 960 - gap, 'PLATE');
    slab(960 + gap, W - 140, 'PLATE');
    const aq = LK.fin(u, c('khisakti') - 0.4, 0.5);
    EI.arrow(760, top - 70, 560, top - 70, aq, '#FFFFFF', 14);
    EI.arrow(1160, top - 70, 1360, top - 70, aq, '#FFFFFF', 14);
    EI.pill('GARAM MANTLE', 960, 600, u, c('garam') - 0.1, { size: 44, col: EC.mantle });
    chip('DHEERE DHEERE KHISAKTI HAIN', 960, 160, u, c('khisakti') - 0.1, { bg: C.yellow, fg: C.ink, size: 50, rot: -0.02 });
    ctx.restore();
  }
};

// a fingertip seen from above, pointing up; the nail's white tip grows by g (0..1)
function fingertip(x, y, s, g) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sk = ctx.createLinearGradient(-120, 0, 120, 0); sk.addColorStop(0, '#B97B5C'); sk.addColorStop(0.5, '#E2AD8D'); sk.addColorStop(1, '#B07253');
  ctx.fillStyle = sk; ctx.beginPath(); ctx.moveTo(-115, 420); ctx.lineTo(-115, -60); ctx.arc(0, -60, 115, Math.PI, 0); ctx.lineTo(115, 420); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(120,70,50,0.5)'; ctx.lineWidth = 3;
  for (const yy of [240, 262]) { ctx.beginPath(); ctx.moveTo(-90, yy); ctx.quadraticCurveTo(0, yy + 14, 90, yy); ctx.stroke(); }   // knuckle creases
  const tip = -150 - 46 * g;
  ctx.fillStyle = '#F6EDE6'; ctx.beginPath(); ctx.moveTo(-74, -110); ctx.quadraticCurveTo(-76, tip, 0, tip - 6); ctx.quadraticCurveTo(76, tip, 74, -110); ctx.closePath(); ctx.fill();
  const nl = ctx.createLinearGradient(0, -120, 0, 120); nl.addColorStop(0, '#F4C9BC'); nl.addColorStop(1, '#E9A99A');
  ctx.fillStyle = nl; ctx.beginPath(); ctx.moveTo(-78, 100); ctx.lineTo(-80, -110); ctx.quadraticCurveTo(0, -136, 80, -110); ctx.lineTo(78, 100); ctx.quadraticCurveTo(0, 128, -78, 100); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(150,90,70,0.6)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(-30, -20, 16, 70, 0, 0, TAU); ctx.fill();
  ctx.restore();
}

// ======================================================================= nail: plates move about as fast as nails grow
S.nail = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EI.cue('nail', w, n);
  EI.bg(t, { heat: 0.5 });
  const nk = c('naakhun') - 0.3, g = ease((u - nk + 0.4) / Math.max(1, d - nk));
  LK.slam('KITNI DHEERE?', 960, 470, u, 0.1, { font: '400 170px Anton', ls: '4px', until: c('utni') - 0.05 });   // a question card in the middle, then the nail comes in
  const a = LK.fin(u, c('utni') - 0.3, 0.5);
  if (a > 0.01) {
    ctx.save(); ctx.globalAlpha *= a;
    // left: the nail and a ruler
    ctx.save(); ctx.beginPath(); ctx.rect(300, 120, 560, 720); ctx.clip();
    fingertip(560, 470, 1.15, g);
    ctx.restore();
    const rx = 790, ry0 = 180, ry1 = 560;
    ctx.fillStyle = '#F2D04B'; ctx.fillRect(rx - 26, ry0, 52, ry1 - ry0);
    ctx.strokeStyle = '#3A2E05'; ctx.lineWidth = 3;
    for (let k = 0; k <= 19; k++) { const yy = ry0 + k * 20, L = k % 5 ? 14 : 28; ctx.beginPath(); ctx.moveTo(rx - 26, yy); ctx.lineTo(rx - 26 + L, yy); ctx.stroke(); }
    EI.pill('NAAKHUN', 560, 790, u, c('utni') - 0.1, { size: 40, col: '#F4C9BC' });
    text('=', 960, 470, { font: '400 160px Anton', fill: '#FFFFFF', stroke: '#000', lw: 8 });
    // right: two plates opening by the same amount
    const gap = 6 + 53 * g, top = 380, x0 = 1080, x1 = 1760, mid = 1420;
    ctx.fillStyle = 'rgba(255,122,47,0.85)'; ctx.fillRect(x0, top + 110, x1 - x0, 140);
    LK.glow(mid, top + 110, 140, '#FFB13B', 0.5 * g);
    for (const [a0, a1] of [[x0, mid - gap / 2], [mid + gap / 2, x1]]) {
      ctx.save(); ctx.beginPath(); ctx.rect(a0, top, a1 - a0, 110); ctx.clip();
      ctx.drawImage(EI.ground(W, 1500, 4), 0, 320, a1 - a0, 180, a0, top, a1 - a0, 110); ctx.restore();
      ctx.strokeStyle = '#2A1408'; ctx.lineWidth = 4; ctx.strokeRect(a0, top, a1 - a0, 110);
    }
    EI.arrow(mid - 60, top - 50, mid - 230, top - 50, g, '#FFFFFF', 12);
    EI.arrow(mid + 60, top - 50, mid + 230, top - 50, g, '#FFFFFF', 12);
    EI.pill('PLATES', mid, 790, u, c('utni') + 0.1, { size: 40, col: '#FF8A65' });
    ctx.restore();
  }
  chip('ITNI HI DHEERE!', 960, 175, u, c('naakhun') - 0.05, { bg: C.yellow, fg: C.ink, size: 64, rot: -0.03 });
  EI.pill('SAAL BHAR MEIN, SIRF KUCH CM', 1420, 640, u, c('badhte') - 0.05, { size: 32, col: '#FFFFFF' });
};

// ======================================================================= india: the Indian plate drifted north and hit Asia; the Himalaya rose
const ASIA = [[120, 100], [1800, 100], [1800, 560], [1580, 600], [1430, 520], [1250, 470], [1165, 402], [990, 378], [870, 380], [720, 392], [600, 440], [500, 500], [400, 468], [300, 520], [120, 470]];
const INDIA = [[0.30, 0], [0.55, 0.02], [0.62, 0.10], [0.78, 0.16], [1, 0.22], [0.98, 0.30], [0.86, 0.33], [0.80, 0.42], [0.72, 0.50], [0.66, 0.62], [0.58, 0.78], [0.50, 0.92], [0.45, 1], [0.40, 0.92], [0.34, 0.78], [0.28, 0.62], [0.22, 0.50], [0.08, 0.44], [0, 0.36], [0.08, 0.30], [0.18, 0.22], [0.22, 0.10]];
function landPoly(pts, fill, line) {
  ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = line; ctx.lineWidth = 5; ctx.stroke();
}
function mountains(x0, x1, y, hmax, k, seed = 9) {
  if (k <= 0.01) return;
  const R = rng(seed), n = 9;
  for (let i = 0; i < n; i++) {
    const cx = lerp(x0, x1, (i + 0.5) / n) + (R() - 0.5) * 30, h = hmax * (0.6 + 0.4 * R()) * clamp(k * 1.3 - i * 0.03), w = 70 + R() * 40;
    if (h < 2) continue;
    ctx.fillStyle = '#6B5B4E'; ctx.beginPath(); ctx.moveTo(cx - w, y); ctx.lineTo(cx, y - h); ctx.lineTo(cx + w, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4E4239'; ctx.beginPath(); ctx.moveTo(cx, y - h); ctx.lineTo(cx + w, y); ctx.lineTo(cx + w * 0.2, y); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#F4F7FB'; ctx.beginPath(); ctx.moveTo(cx - w * 0.32, y - h * 0.68); ctx.lineTo(cx, y - h); ctx.lineTo(cx + w * 0.32, y - h * 0.68); ctx.lineTo(cx + w * 0.1, y - h * 0.74); ctx.lineTo(cx - w * 0.08, y - h * 0.66); ctx.closePath(); ctx.fill();
  }
}
S.india = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EI.cue('india', w, n);
  const hit = c('takra') + 0.1, l2 = c('line2') - 0.2;
  const [sx, sy] = EI.shake(u, hit, 16, 0.7);
  ctx.save(); ctx.translate(sx, sy);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0D3A63'); g.addColorStop(1, '#06203A');
  ctx.fillStyle = g; ctx.fillRect(-40, -40, W + 80, H + 80);
  ctx.save(); ctx.globalAlpha = 0.15; ctx.strokeStyle = '#9FD3FF'; ctx.lineWidth = 2;      // a few ocean waves
  for (let k = 0; k < 9; k++) { const yy = 560 + k * 60; ctx.beginPath(); for (let xx = -20; xx < W + 20; xx += 20) { const y2 = yy + 6 * Math.sin(xx * 0.02 + t * 1.5 + k); xx < 0 ? ctx.moveTo(xx, y2) : ctx.lineTo(xx, y2); } ctx.stroke(); }
  ctx.restore();
  landPoly(ASIA, '#7E9A5A', '#3E5128');
  text('ASIA', 520, 250, { font: '400 90px Anton', ls: '10px', fill: 'rgba(255,255,255,0.85)', stroke: '#2B3A1A', lw: 8 });
  // India drifts up until the hit, then a little crumple
  const wI = 400, hI = 460, fx = 760, fy = 382;
  const k = ease(clamp((u - 0.2) / Math.max(0.5, hit - 0.2)));
  const oy = lerp(520, 0, k) + (u > hit ? -6 * ease((u - hit) / 0.6) : 0);
  const pts = INDIA.map(([a, b]) => [fx + a * wI, fy + oy + b * hI]);
  landPoly(pts, '#C98F55', '#6A4120');
  // the label and the arrow show only above the caption band, while India rises
  const pyI = fy + oy + hI * 0.45, pa = clamp((830 - pyI) / 80);
  if (pa > 0.01) { ctx.save(); ctx.globalAlpha *= pa; EI.pill('BHARAT KI PLATE', fx + wI * 0.47, pyI, u, 0.3, { size: 34, col: '#FF8A65' }); ctx.restore(); }
  if (u < hit) { ctx.save(); ctx.beginPath(); ctx.rect(-40, -40, W + 80, 880); ctx.clip(); EI.arrow(fx + wI * 0.47, fy + oy + hI * 0.98, fx + wI * 0.47, fy + oy + hI * 0.66, LK.fin(u, 0.5, 0.4), '#FFFFFF', 12); ctx.restore(); }
  mountains(800, 1180, 392, 110, ease((u - c('upar') + 0.3) / 1.4));
  ctx.restore();
  chip('KARODON SAAL PEHLE', 1480, 760, u, c('karodon') - 0.05, { bg: '#FFFFFF', fg: C.ink, size: 42, rot: 0.02, until: l2 });
  EI.flash(0.8 * (1 - clamp((u - hit) / 0.35)) * (u > hit ? 1 : 0));
  LK.slam('TAKKAR!', 1480, 300, u, hit, { font: '400 130px Anton', fill: '#FF6B6B', ls: '6px', until: l2 });
  LK.slam('HIMALAYA!', 990, 210, u, c('himalaya') - 0.1, { font: '400 120px Anton', fill: '#FFFFFF', ls: '8px' });
  EI.pill('ZAMEEN UPAR UTHI', 1480, 300, u, c('upar') - 0.1, { size: 40, col: C.yellow });
};

// ======================================================================= himalaya: the real mountains, still rising
S.himalaya = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EI.cue('himalaya', w, n);
  const l2 = c('line2') - 0.2;
  const v = LK.camera('himalaya', u, d, [[0.52, 0.6, 1.22], [0.55, 0.56, 1.38]], [0, 0, W, H]);
  const sh = ctx.createLinearGradient(0, H * 0.55, 0, H); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = sh; ctx.fillRect(0, 0, W, H);
  // India pushes north (into the picture)
  const pa = LK.fin(u, c('dhakel') - 0.5, 0.5);
  if (pa > 0.01) {
    ctx.save(); ctx.globalAlpha *= pa * (1 - 0.6 * clamp((u - l2) / 0.5));
    const ph = (t * 0.9) % 1;
    for (const x of [620, 960, 1300]) EI.arrow(x, 860 - 40 * ph, x, 700 - 40 * ph, 1, '#FFFFFF', 16);
    ctx.restore();
    EI.pill('BHARAT KI PLATE', 960, 640, u, c('bharat') - 0.1, { size: 40, col: '#FF8A65', until: l2 });
  }
  // and the peaks go up a little every year
  if (v && u > l2) {
    const peaks = [[0.53, 0.52], [0.8, 0.505], [0.39, 0.57]];
    peaks.forEach(([fx, fy], i) => {
      const [px, py] = v.pt(fx, fy), q = LK.fin(u, c('upar') - 0.4 + i * 0.15, 0.4), bob = 10 * Math.sin(t * 4 + i);
      EI.arrow(px, py - 40 + bob, px, py - 170 + bob, q, C.yellow, 13);
    });
    chip('HAR SAAL THODA SA UPAR!', 960, 180, u, c('har') - 0.1, { bg: C.yellow, fg: C.ink, size: 54, rot: -0.02 });
  }
  LK.lower('KANCHENJUNGA', 'SIKKIM, BHARAT', u, 0.6, { col: '#9FD3FF', until: l2 - 0.3, y: 200 });
  LK.slam('AAJ BHI!', 1500, 340, u, c('aaj') - 0.1, { font: '400 110px Anton', fill: C.yellow, ls: '6px', until: l2 });
};

// ======================================================================= volcano: magma comes out through cracks; lava cools into new rock
const VLAVA = { fps: 15, n: 0 };
function lavaClip(u, a, box, o = {}) {
  if (!VLAVA.n) { while (IMG['vlava_' + String(VLAVA.n).padStart(3, '0')]) VLAVA.n++; VLAVA.n = VLAVA.n || -1; }
  if (VLAVA.n > 0) {
    const i = Math.max(0, Math.floor((u - a) * VLAVA.fps)), j = Math.floor(i / VLAVA.n) % 2 ? VLAVA.n - 1 - (i % VLAVA.n) : i % VLAVA.n;   // ping-pong
    return photo('vlava_' + String(j).padStart(3, '0'), 0.5, 0.5, o.z || 1.02, box);
  }
  return LK.camera('lava', u - a, 6, [[0.5, 0.5, 1.05], [0.52, 0.48, 1.18]], box);
}
S.volcano = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EI.cue('volcano', w, n);
  const l2 = c('line2') - 0.25, l3 = c('line3') - 0.25;
  const a0 = 1 - clamp((u - l2) / 0.35), a1 = EI.part(u, l2, l3), a2 = clamp((u - l3) / 0.35);
  if (a0 > 0.01) {
    ctx.save(); ctx.globalAlpha *= a0;
    EI.bg(t, { heat: 1 });
    const X = 960, Y = 520, R = 300;
    EI.earthCut(X, Y, R, t, { open: 1, a0: -Math.PI * 0.75, span: Math.PI / 2, flow: 1.2 });
    const q = LK.fin(u, c('garmi') - 0.3, 0.5);
    for (let i = 0; i < 5; i++) {
      const an = -Math.PI * 0.72 + i * Math.PI * 0.11, ph = ((t * 0.8 + i * 0.37) % 1);
      const r0 = R * (0.3 + 0.5 * ph), r1 = r0 + R * 0.35;
      ctx.save(); ctx.globalAlpha *= q * (1 - ph);
      EI.arrow(X + Math.cos(an) * r0, Y + Math.sin(an) * r0, X + Math.cos(an) * r1, Y + Math.sin(an) * r1, 1, '#FFE08A', 10);
      ctx.restore();
    }
    EI.pill('ANDAR KI GARMI', 960, 800, u, c('garmi') - 0.1, { size: 40, col: '#FF9A3C' });
    chip('BAHAR KAISE?', 1530, 300, u, c('bahar') - 0.1, { bg: C.yellow, fg: C.ink, size: 56, rot: 0.03 });
    ctx.restore();
  }
  if (a1 > 0.01) {
    ctx.save(); ctx.globalAlpha *= a1;
    lavaClip(u, l2, [0, 0, W, H]);
    const sh = ctx.createLinearGradient(0, 0, 0, H); sh.addColorStop(0, 'rgba(0,0,0,0.35)'); sh.addColorStop(0.3, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(0,0,0,0.25)');
    ctx.fillStyle = sh; ctx.fillRect(0, 0, W, H);
    EI.pill('DARAAR SE BAHAR', 520, 170, u, c('daraar') - 0.1, { size: 40, col: '#FF9A3C' });
    LK.slam('JWALAMUKHI!', 1350, 190, u, c('jwalamukhi') - 0.1, { font: '400 140px Anton', fill: '#FFC14D', ls: '6px' });
    ctx.restore();
  }
  if (a2 > 0.01) {
    ctx.save(); ctx.globalAlpha *= a2;
    EI.bg(t, { heat: 0.8 });
    const tl = c('thanda') - 0.3, k2 = LK.pop(u, tl, 0.5);
    EI.framePhoto('pahoehoe', [170, 190, 720, 520], u - l3, d - l3, [[0.5, 0.5, 1.0], [0.5, 0.5, 1.1]], { line: '#FFB13B' });
    EI.pill('LAVA', 530, 790, u, c('lava') - 0.1, { size: 48, col: '#FF9A3C' });
    EI.arrow(925, 450, 1000, 450, LK.fin(u, tl - 0.2, 0.4), '#FFFFFF', 14);
    if (k2 > 0.01) {
      ctx.save(); ctx.translate(1390, 450); ctx.scale(k2, k2); ctx.translate(-1390, -450);
      EI.framePhoto('coollava', [1030, 190, 720, 520], u - tl, d - tl, [[0.5, 0.5, 1.0], [0.48, 0.5, 1.08]], { line: '#B0B6BE' });
      ctx.restore();
      text('THANDA HOKAR', 1390, 160, { font: '800 30px Poppins', ls: '3px', fill: '#9FD3FF', alpha: LK.fin(u, tl + 0.2) });
    }
    EI.pill('NAYI CHATTAN!', 1390, 790, u, c('nayi') - 0.1, { size: 48, col: '#CFD6DE' });
    ctx.restore();
  }
};

// ======================================================================= quake: plates slip, the ground shakes; it happens at plate edges; scientists watch
const RIM = [[0.333, 0.229], [0.292, 0.252], [0.245, 0.282], [0.156, 0.305], [0.128, 0.359], [0.094, 0.458], [0.091, 0.519], [0.146, 0.549], [0.198, 0.595],
  [0.245, 0.61], [0.224, 0.694], [0.37, 0.343], [0.401, 0.397], [0.443, 0.458], [0.484, 0.481], [0.503, 0.549], [0.513, 0.61], [0.521, 0.687], [0.516, 0.755],
  [0.646, 0.252], [0.695, 0.549], [0.695, 0.671], [0.917, 0.412], [0.885, 0.427], [0.729, 0.358], [0.781, 0.358]];
S.quake = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EI.cue('quake', w, n);
  const l2 = c('line2') - 0.25, l3 = c('line3') - 0.25, slip = c('achaanak') + 0.1;
  const a0 = 1 - clamp((u - l2) / 0.35), a1 = EI.part(u, l2, l3), a2 = clamp((u - l3) / 0.35);
  if (a0 > 0.01) {
    ctx.save(); ctx.globalAlpha *= a0;
    EI.bg(t, { heat: 0.5 });
    const [sx, sy] = EI.shake(u, slip, 22, 1.2);
    ctx.save(); ctx.translate(sx, sy);
    const top = 300, bot = 820, fx0 = 900, fx1 = 1060, drop = 46 * easeOut(clamp((u - slip) / 0.25));
    // left block
    ctx.save(); ctx.beginPath(); ctx.moveTo(260, top); ctx.lineTo(fx1, top); ctx.lineTo(fx0, bot); ctx.lineTo(260, bot); ctx.closePath(); ctx.clip();
    ctx.drawImage(EI.ground(W, 1500, 8), 0, 0, 1660, 900, 260, top - 10, 1660, 900 * (bot - top) / 900 + 10); ctx.restore();
    ctx.fillStyle = '#5E8C3A'; ctx.fillRect(260, top - 14, fx1 - 260, 16);
    // right block, slipped down
    ctx.save(); ctx.translate(0, drop); ctx.beginPath(); ctx.moveTo(fx1 + 8, top); ctx.lineTo(1660, top); ctx.lineTo(1660, bot); ctx.lineTo(fx0 + 8, bot); ctx.closePath(); ctx.clip();
    ctx.drawImage(EI.ground(W, 1500, 8), 0, 0, 1660, 900, 260, top - 10, 1660, 900 * (bot - top) / 900 + 10); ctx.restore();
    ctx.save(); ctx.translate(0, drop); ctx.fillStyle = '#5E8C3A'; ctx.fillRect(fx1 + 8, top - 14, 1660 - fx1 - 8, 16); ctx.restore();
    ctx.strokeStyle = '#1A0E06'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(fx1 + 4, top - 20); ctx.lineTo(fx0 + 4, bot + 20); ctx.stroke();
    // trees on top, for scale
    for (const [x, dy] of [[480, 0], [700, 0], [1300, drop], [1520, drop]]) {
      ctx.fillStyle = '#4A3020'; ctx.fillRect(x - 7, top - 70 + dy, 14, 58);
      circle(x, top - 92 + dy, 42, '#3F7A34'); circle(x - 22, top - 72 + dy, 28, '#4E8E40'); circle(x + 24, top - 74 + dy, 30, '#356A2C');
    }
    if (u > slip) { LK.glow(980, 560, 300, '#FFFFFF', 0.4 * (1 - clamp((u - slip) / 0.6))); }
    ctx.restore();
    const sa = LK.fin(u, 0.3, 0.4);
    seismo(1180, 120, 560, 150, t, sa, [slip + sc.t0], {});
    LK.slam('BHOOKAMP!', 600, 160, u, c('bhookamp') - 0.1, { font: '400 120px Anton', fill: '#FF6B6B', ls: '6px' });
    ctx.restore();
  }
  if (a1 > 0.01) {
    ctx.save(); ctx.globalAlpha *= a1;
    const v = LK.camera('plates', u - l2, l3 - l2 + 0.5, [[0.5, 0.5, 1.0], [0.5, 0.5, 1.05]], [0, 0, W, H]);
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, 0, W, H);
    if (v) RIM.forEach(([fx, fy], i) => {
      const [px, py] = v.pt(fx, fy), k = LK.pop(u, c('kinaar') - 0.6 + i * 0.04, 0.35);
      if (k <= 0.01) return;
      const pul = 1 + 0.15 * Math.sin(t * 6 + i);
      ctx.save(); ctx.translate(px, py); ctx.scale(k * pul, k * pul);
      if (i % 3 === 1) { ctx.fillStyle = '#FF3B3B'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(18, 13); ctx.lineTo(-18, 13); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      else { LK.glow(0, 0, 34, '#FFE14D', 0.8); circle(0, 0, 12, '#FFE14D', '#0B0F1A', 3); }
      ctx.restore();
    });
    chip('PLATES KE KINAARON PAR!', 960, 150, u, c('kinaar') - 0.1, { bg: C.yellow, fg: C.ink, size: 54, rot: -0.02 });
    // legend
    const lg = LK.fin(u, c('kinaar') + 0.4, 0.4);
    if (lg > 0.01) {
      ctx.save(); ctx.globalAlpha *= lg;
      LK.panel(1380, 640, 440, 170, 1, { fill: 'rgba(8,6,10,0.78)', r: 20 });
      LK.glow(1430, 690, 30, '#FFE14D', 0.8); circle(1430, 690, 12, '#FFE14D', '#0B0F1A', 3);
      text('BHOOKAMP', 1465, 692, { font: '800 32px Poppins', align: 'left', fill: '#FFFFFF', ls: '1px' });
      ctx.fillStyle = '#FF3B3B'; ctx.beginPath(); ctx.moveTo(1430, 740); ctx.lineTo(1448, 773); ctx.lineTo(1412, 773); ctx.closePath(); ctx.fill();
      text('JWALAMUKHI', 1465, 762, { font: '800 32px Poppins', align: 'left', fill: '#FFFFFF', ls: '1px' });
      ctx.restore();
    }
    ctx.restore();
  }
  if (a2 > 0.01) {
    ctx.save(); ctx.globalAlpha *= a2;
    EI.bg(t, { heat: 0.35 });
    const s0 = Math.floor((t - 0.3) / 2.6) * 2.6 + 0.3;
    seismo(250, 230, 860, 440, t, 1, [s0 - 2.6, s0], { label: 'BHOOKAMP KI MACHINE' });
    EI.pill('VAIGYANIK NAZAR RAKHTE HAIN', 1540, 330, u, c('vaigyanik') - 0.1, { size: 34, col: '#7CFFB8' });
    const tk = LK.pop(u, c('surakshit') - 0.1, 0.45);
    if (tk > 0.01) { ctx.save(); ctx.translate(1480, 560); ctx.scale(tk, tk); LK.tickMark(-170, 0, 1.6); text('SURAKSHIT!', -100, 6, { font: '400 90px Anton', align: 'left', fill: '#2EE67A', stroke: '#000', lw: 8, ls: '3px' }); ctx.restore(); }
    ctx.restore();
  }
};

// ======================================================================= magnet: the spinning liquid iron makes Earth a giant magnet
function fieldLines(X, Y, R, q, t, col, Ls = [1.3, 1.65, 2.05]) {
  if (q <= 0.01) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.setLineDash([18, 14]); ctx.lineDashOffset = -t * 40;
  for (const L of Ls) {
    const th0 = Math.asin(Math.sqrt(1 / L)), th1 = Math.PI - th0;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      const n = 60, m = Math.max(2, Math.round(n * q));
      for (let i = 0; i <= m; i++) {
        const th = lerp(th0, th1, (i / n)), r = L * R * Math.sin(th) ** 2;
        const x = X + side * r * Math.sin(th), y = Y - r * Math.cos(th);
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
  }
  ctx.restore();
}
S.magnet = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EI.cue('magnet', w, n);
  const l3 = c('line3') - 0.25;
  EI.SPACE0(t, { tint: '#1C8C7A' });
  const X = 700, Y = 520, R = 260, op = ease((u - c('ghoomta') + 0.3) / 0.7);
  const fq = ease((u - c('magnet') + 0.5) / 1.0);
  LK.glow(X, Y, R * 2.2, '#7CF2D8', 0.18 * fq);
  fieldLines(X, Y, R, fq, t, LK.rgba('#7CF2D8', 0.85));
  EI.earthCut(X, Y, R, t, { open: op, a0: -Math.PI, span: Math.PI / 2, hl: 'outer', hlk: 0.8 * op, flow: 2.5 });
  EI.pill('GHOOMTA PIGHLA LOHA', X, 805, u, c('ghoomta') + 0.2, { size: 36, col: EC.outer, until: c('magnet') - 0.2 });
  LK.slam('BADA MAGNET!', X, 150, u, c('magnet') - 0.1, { font: '400 110px Anton', fill: '#7CF2D8', ls: '6px' });
  const ca = LK.pop(u, c('compass') - 0.2, 0.5);
  if (ca > 0.01) {
    ctx.save(); ctx.translate(1530, 500); ctx.scale(ca, ca); ctx.translate(-1530, -500);
    EI.discPhoto('compass', 1530, 500, 220, 0.5, 0.5, 1.02, { ring: 'rgba(124,242,216,0.9)' });
    ctx.restore();
    EI.pill('COMPASS', 1530, 790, u, c('compass') + 0.1, { size: 40, col: '#7CF2D8' });
  }
  const ua = LK.fin(u, c('uttar') - 0.2, 0.4);
  if (ua > 0.01) {
    const bob = 8 * Math.sin(t * 4);
    EI.arrow(1830, 400 + bob, 1830, 230 + bob, ua, C.yellow, 14);
    text('UTTAR', 1830, 450 + bob, { font: '400 46px Anton', fill: C.yellow, stroke: '#000', lw: 6, ls: '2px', alpha: ua });
  }
};

// ======================================================================= shield: the magnetic field is an invisible shield against fast particles from the Sun
S.shield = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EI.cue('shield', w, n);
  const l2 = c('line2') - 0.25;
  EI.SPACE0(t, { tint: '#1C6C8C' });
  LK.glow(60, 540, 900, '#FFB13B', 0.45);
  LK.cutDraw('sun', -260, 540, 1100);
  const X = 1300, Y = 540, R = 130, nose = 260, P = 230;
  const bx = X - nose, xb = (dy) => bx + dy * dy / (2 * P);
  const ka = ease((u - c('kavach') + 0.4) / 0.9);
  if (ka > 0.01) {
    // the bow and the tail, drawn as glowing curves
    ctx.save(); ctx.globalAlpha *= ka;
    const g = ctx.createRadialGradient(X, Y, R, X, Y, nose * 1.6); g.addColorStop(0, 'rgba(124,242,216,0.16)'); g.addColorStop(1, 'rgba(124,242,216,0)');
    ctx.fillStyle = g; ctx.beginPath();
    for (let dy = -470; dy <= 470; dy += 10) { const x = xb(dy); dy === -470 ? ctx.moveTo(x, Y + dy) : ctx.lineTo(x, Y + dy); }
    ctx.lineTo(W + 20, Y + 470); ctx.lineTo(W + 20, Y - 470); ctx.closePath(); ctx.fill();
    for (const [off, al, lw] of [[0, 0.95, 6], [40, 0.5, 4], [80, 0.28, 3]]) {
      ctx.strokeStyle = `rgba(124,242,216,${al})`; ctx.lineWidth = lw; ctx.shadowColor = '#7CF2D8'; ctx.shadowBlur = 18;
      ctx.beginPath(); const span = 470 * ka;
      for (let dy = -span; dy <= span; dy += 8) { const x = xb(dy) - off; dy === -span ? ctx.moveTo(x, Y + dy) : ctx.lineTo(x, Y + dy); }
      ctx.stroke();
    }
    ctx.restore();
  }
  fieldLines(X, Y, R, ka, t, 'rgba(124,242,216,0.45)', [1.5, 2.0]);
  EI.earthPhoto(X, Y, R);
  EI.pill('ADRISHYA KAVACH', X + 120, 150, u, c('adrishya') - 0.1, { size: 40, col: '#7CF2D8' });
  // fast particles from the Sun, turned aside by the shield
  if (u > l2 - 0.3) {
    const pa = LK.fin(u, l2 - 0.3, 0.5), Rr = rng(5);
    ctx.save(); ctx.globalAlpha *= pa; ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 70; i++) {
      const y0 = (Rr() - 0.5) * 860 || 1, sp = 420 + Rr() * 260, ph = Rr() * 2000;
      const x = 280 + ((u * sp + ph) % 1700);
      const pos = (xx) => { let y = y0; if (xx > xb(y0)) { const yy = Math.sqrt(Math.max(0, 2 * P * (xx - bx))) + 14; if (yy > Math.abs(y0)) y = Math.sign(y0) * yy; } return [xx, Y + y]; };
      const [x1, y1] = pos(x), [x2, y2] = pos(x - 40);
      ctx.strokeStyle = 'rgba(255,214,110,0.75)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x1, y1); ctx.stroke();
      circle(x1, y1, 4, '#FFE7A0');
    }
    ctx.restore();
  }
  EI.pill('SURAJ KE TEZ KAN', 560, 170, u, c('suraj') - 0.1, { size: 40, col: '#FFC14D' });
  chip('HAMEIN BACHATA HAI!', X, 790, u, c('bachata') - 0.1, { bg: '#7CF2D8', fg: C.ink, size: 54, rot: -0.02 });
};

// ======================================================================= demo: make an Earth at home (with an adult)
function potDraw(x, y, t) {
  // stove flame
  for (let i = 0; i < 9; i++) {
    const fx = x - 200 + i * 50, fh = 34 + 10 * Math.sin(t * 13 + i * 1.7);
    const g = ctx.createLinearGradient(0, y + 230, 0, y + 230 - fh); g.addColorStop(0, '#1E5BFF'); g.addColorStop(1, 'rgba(120,200,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(fx - 14, y + 232); ctx.quadraticCurveTo(fx, y + 230 - fh * 1.4, fx + 14, y + 232); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#2B2F36'; ctx.fillRect(x - 300, y + 232, 600, 34);
  // pot body
  const g = ctx.createLinearGradient(x - 250, 0, x + 250, 0); g.addColorStop(0, '#6B737E'); g.addColorStop(0.35, '#D9DEE4'); g.addColorStop(0.6, '#A5ADB7'); g.addColorStop(1, '#5A616B');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 250, y - 120); ctx.lineTo(x - 236, y + 220); ctx.quadraticCurveTo(x, y + 240, x + 236, y + 220); ctx.lineTo(x + 250, y - 120); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3C424B'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.roundRect(x + s * 250 - (s > 0 ? 0 : 70), y - 100, 70, 26, 12); ctx.fill(); }
  // water and the egg
  ctx.fillStyle = '#9FC9E6'; ctx.beginPath(); ctx.ellipse(x, y - 120, 250, 44, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C9E4F5'; ctx.beginPath(); ctx.ellipse(x, y - 122, 236, 36, 0, 0, TAU); ctx.fill();
  const ey = y - 128 + 4 * Math.sin(t * 5);
  const eg = ctx.createRadialGradient(x + 20, ey - 30, 6, x + 40, ey - 6, 70); eg.addColorStop(0, '#E9C39B'); eg.addColorStop(1, '#A8693C');
  ctx.fillStyle = eg; ctx.beginPath(); ctx.ellipse(x + 40, ey - 6, 54, 40, -0.25, Math.PI, 0); ctx.closePath(); ctx.fill();
  const R = rng(3);
  for (let i = 0; i < 14; i++) { const bx = x + (R() - 0.5) * 420, br = 4 + R() * 8, ph = (t * 2 + R()) % 1; circle(bx, y - 120 + (R() - 0.5) * 50 - ph * 6, br * (1 - ph), 'rgba(255,255,255,0.8)'); }
  ctx.fillStyle = 'rgba(160,170,180,0.9)'; ctx.beginPath(); ctx.ellipse(x, y - 120, 252, 46, 0, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = '#B7BEC7'; ctx.stroke();
  // steam
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const ph = (t * 0.45 + i * 0.2) % 1, sx = x - 160 + i * 80;
    ctx.strokeStyle = `rgba(255,255,255,${0.45 * Math.sin(ph * Math.PI)})`; ctx.lineWidth = 16;
    ctx.beginPath(); ctx.moveTo(sx, y - 170 - ph * 200);
    ctx.bezierCurveTo(sx + 40, y - 220 - ph * 200, sx - 40, y - 260 - ph * 200, sx + 10, y - 320 - ph * 200); ctx.stroke();
  }
  ctx.restore();
}
function warnSign(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#FFD23F'; ctx.strokeStyle = '#0B0F1A'; ctx.lineWidth = 10; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(0, -80); ctx.lineTo(90, 75); ctx.lineTo(-90, 75); ctx.closePath(); ctx.fill(); ctx.stroke();
  text('!', 0, 18, { font: '400 110px Anton', fill: '#0B0F1A' });
  ctx.restore();
}
// a clay ball with layers; cut (0..1) opens it into two halves
function clayBall(x, y, rs, cut, t) {
  const cols = ['#FFD23F', '#FF7A2F', '#8D6E63'], tex = EI.noiseTex(31, 256, 220, ['#000000', '#FFFFFF'], 3, 10);
  const shade = (cx, r) => { const g = ctx.createRadialGradient(cx - r * 0.35, y - r * 0.4, r * 0.1, cx, y, r); g.addColorStop(0, 'rgba(255,255,255,0.35)'); g.addColorStop(0.6, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.45)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, y, r, 0, TAU); ctx.fill(); };
  const outer = rs.reduce((m, r) => Math.max(m, r), 0), top = rs.map((r) => r > 0).lastIndexOf(true);
  if (top < 0) return;
  if (cut <= 0.01) {
    circle(x, y, rs[top], cols[top]);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, rs[top], 0, TAU); ctx.clip(); ctx.globalAlpha = 0.12; ctx.globalCompositeOperation = 'overlay'; ctx.drawImage(tex, x - outer, y - outer, 2 * outer, 2 * outer); ctx.restore();
    shade(x, rs[top]);
    return;
  }
  const off = 70 * ease(cut);
  // left: the outside of the ball
  ctx.save(); ctx.beginPath(); ctx.rect(x - off - outer - 10, y - outer - 10, outer + 10, 2 * outer + 20); ctx.clip();
  circle(x - off, y, rs[top], cols[top]); shade(x - off, rs[top]); ctx.restore();
  // right: the cut face, every layer showing
  ctx.save(); ctx.beginPath(); ctx.rect(x + off, y - outer - 10, outer + 10, 2 * outer + 20); ctx.clip();
  for (let i = top; i >= 0; i--) circle(x + off, y, rs[i], cols[i]);
  ctx.globalAlpha = 0.12; ctx.globalCompositeOperation = 'overlay'; ctx.drawImage(tex, x + off - outer, y - outer, 2 * outer, 2 * outer);
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + off, y - rs[top]); ctx.lineTo(x + off, y + rs[top]); ctx.stroke(); ctx.restore();
}
S.demo = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EI.cue('demo', w, n);
  const l2 = c('line2') - 0.25, l3 = c('line3') - 0.25;
  const a0 = 1 - clamp((u - l2) / 0.35), a1 = EI.part(u, l2, l3), a2 = clamp((u - l3) / 0.35);
  EI.bg(t, { heat: 0.3, seed: 8 });
  if (a0 > 0.01) {
    ctx.save(); ctx.globalAlpha *= a0;
    potDraw(640, 520, t);
    chip('BADON KI MADAD SE', 640, 150, u, c('madad') - 0.1, { bg: '#CE93D8', fg: C.ink, size: 50, rot: -0.02 });
    const wk = LK.pop(u, c('garam') - 0.2, 0.45);
    if (wk > 0.01) {
      ctx.save(); ctx.translate(1430, 470); ctx.scale(wk, wk);
      LK.panel(-330, -260, 660, 520, 1, { fill: 'rgba(20,10,6,0.88)', r: 28, line: '#FFD23F', lw: 5 });
      warnSign(0, -130, 0.9);
      text('GARAM PAANI', 0, 20, { font: '400 64px Anton', fill: '#FFFFFF', ls: '3px' });
      text('+ CHAAKU', 0, 95, { font: '400 64px Anton', fill: '#FFFFFF', ls: '3px' });
      ctx.restore();
    }
    chip('SIRF BADE CHHUENGE!', 1430, 790, u, c('sirf') - 0.1, { bg: '#FF3B3B', fg: '#FFFFFF', size: 46, rot: 0.02 });
    ctx.restore();
  }
  if (a1 > 0.01) {
    ctx.save(); ctx.globalAlpha *= a1;
    const v = EI.framePhoto('egg_cut', [250, 150, 700, 660], u - l2, l3 - l2 + 0.6, [[0.24, 0.45, 1.25], [0.24, 0.45, 1.3]], { line: '#CE93D8' });
    EI.pill('BEECH SE KAATA', 600, 790, u, c('kaatein') - 0.2, { size: 34, col: '#CE93D8', until: c('chhilka') - 0.1 });
    const ek = LK.pop(u, c('chhilka') - 0.25, 0.45);
    if (ek > 0.01) {
      ctx.save(); ctx.translate(1120, 260); ctx.scale(ek, ek); ctx.translate(-1120, -260);
      EI.discPhoto('egg', 1120, 260, 95, 0.5, 0.5, 1.25, { ring: 'rgba(255,255,255,0.8)', lw: 5 });
      ctx.restore();
    }
    EI.pill('CHHILKA = CRUST', 1460, 260, u, c('chhilka') - 0.1, { size: 40, col: EC.crust });
    if (v) {
      const [zx, zy] = v.pt(0.38, 0.34), [wx, wy] = v.pt(0.4, 0.72);
      EI.callout(zx, zy, 1460, 450, 'ZARDI = CORE', u, c('zardi') - 0.15, EC.outer, { size: 40 });
      EI.callout(wx, wy, 1460, 640, 'SAFED HISSA = MANTLE', u, c('safed') - 0.15, EC.mantle, { size: 40 });
    }
    ctx.restore();
  }
  if (a2 > 0.01) {
    ctx.save(); ctx.globalAlpha *= a2;
    const g1 = c('gend') - 0.2, g2 = c('alag') - 0.1, g3 = c('parten') - 0.1, ct = c('aadha') - 0.1;
    const rs = [110 * LK.pop(u, g1, 0.5), 205 * LK.pop(u, g2, 0.5), 240 * LK.pop(u, g3 + 0.3, 0.5)];
    clayBall(900, 490, rs, clamp((u - ct) / 0.5), t);
    if (u > ct - 0.2 && u < ct + 0.4) { const q = clamp((u - ct + 0.2) / 0.3); ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(900, 220); ctx.lineTo(900, lerp(220, 760, q)); ctx.stroke(); ctx.restore(); }
    LK.slam('CLAY KI PRITHVI', 900, 150, u, l3 + 0.1, { font: '400 100px Anton', fill: '#CE93D8', ls: '4px' });
    chip('ALAG ALAG RANG', 1520, 330, u, g2, { bg: '#FFFFFF', fg: C.ink, size: 44, rot: 0.03 });
    const lk = LK.fin(u, ct + 0.5, 0.4);
    if (lk > 0.01) {
      const ox = 900 + 70;
      ctx.save(); ctx.globalAlpha *= lk;
      EI.callout(ox + 225, 400, 1500, 470, 'CRUST', u, ct + 0.5, '#8D6E63', { size: 36 });
      EI.callout(ox + 160, 520, 1500, 590, 'MANTLE', u, ct + 0.65, '#FF7A2F', { size: 36 });
      EI.callout(ox + 60, 490, 1500, 710, 'CORE', u, ct + 0.8, '#FFD23F', { size: 36 });
      ctx.restore();
    }
  }
};

// ======================================================================= score: all three right?
function medalDraw(x, y, r, u, a) {
  const k = LK.pop(u, a, 0.55);
  if (k <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(0.05 * Math.sin(u * 2));
  ctx.fillStyle = '#1E88E5'; ctx.beginPath(); ctx.moveTo(-r * 0.75, -r * 1.85); ctx.lineTo(-r * 0.2, -r * 1.85); ctx.lineTo(r * 0.12, -r * 0.6); ctx.lineTo(-r * 0.4, -r * 0.6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#E53935'; ctx.beginPath(); ctx.moveTo(r * 0.75, -r * 1.85); ctx.lineTo(r * 0.2, -r * 1.85); ctx.lineTo(-r * 0.12, -r * 0.6); ctx.lineTo(r * 0.4, -r * 0.6); ctx.closePath(); ctx.fill();
  LK.glow(0, 0, r * 2.2, '#FFD23F', 0.45);
  const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); g.addColorStop(0, '#FFF3B0'); g.addColorStop(0.6, '#FFC83D'); g.addColorStop(1, '#C98A00');
  circle(0, 0, r, g); circle(0, 0, r * 0.8, null, 'rgba(120,70,0,0.55)', 6);
  text('3/3', 0, 8, { font: `400 ${Math.round(r * 0.8)}px Anton`, fill: '#5A3A00', ls: '2px' });
  ctx.restore();
}
function star5(x, y, r, col) {
  ctx.fillStyle = col; ctx.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  ctx.closePath(); ctx.fill();
}
S.score = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => EI.cue('score', w, n);
  EI.SPACE0(t, { tint: '#C98A00' });
  const sa = c('shaabaash') - 0.15;
  LK.rays(620, 500, 900, u, sa, '#FFFFFF', 0.16);
  medalDraw(620, 560, 170, u, 0.15);
  for (let i = 0; i < 7; i++) {
    const an = -Math.PI * 0.9 + i * Math.PI * 0.3, k = LK.pop(u, sa + i * 0.06, 0.4), rr = 280 + 30 * Math.sin(t * 2 + i);
    if (k > 0.01) { ctx.save(); ctx.translate(620 + Math.cos(an) * rr, 560 + Math.sin(an) * rr * 0.85); ctx.scale(k, k); ctx.rotate(t * 0.8 + i); star5(0, 0, 34, i % 2 ? '#FFD23F' : '#FFFFFF'); ctx.restore(); }
  }
  EI.pill('TEENO JAWAB SAHI?', 1340, 250, u, 0.2, { size: 44, col: C.yellow });
  LK.slam('SHAABAASH!', 1340, 450, u, sa, { font: '400 150px Anton', fill: C.yellow, ls: '6px' });
  chip('PRITHVI EXPERT!', 1340, 640, u, c('expert') - 0.1, { bg: '#FFFFFF', fg: C.ink, size: 64, rot: -0.03 });
};

// ======================================================================= end: badge, channel name, LIKE then SUBSCRIBE (no bell)
function thumbIcon(x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
  ctx.beginPath(); ctx.roundRect(-52, -6, 24, 58, 6); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-22, -6); ctx.lineTo(-8, -14); ctx.lineTo(4, -46); ctx.quadraticCurveTo(9, -58, 20, -54);
  ctx.quadraticCurveTo(31, -48, 25, -26); ctx.lineTo(20, -10); ctx.lineTo(44, -10); ctx.quadraticCurveTo(57, -9, 54, 4);
  ctx.lineTo(47, 43); ctx.quadraticCurveTo(44, 52, 34, 52); ctx.lineTo(-22, 52); ctx.closePath(); ctx.fill();
  ctx.restore();
}
S.end = (u, sc, t) => {
  const p = LK.spec('end'), d = LK.dur(sc);
  EI.SPACE0(t, { tint: '#FF7A2F' });
  // the Earth rising at the bottom, its inside glowing
  EI.earthCut(W / 2, 1520, 760, t, { open: 1, a0: -Math.PI * 0.75, span: Math.PI / 2, flow: 0.6, alpha: 0.9 });
  ctx.fillStyle = 'rgba(2,3,10,0.35)'; ctx.fillRect(0, 0, W, H);
  const k = easeOutBack(u / 0.5);
  ctx.save(); ctx.translate(W / 2, 215); ctx.scale(k * 0.8, k * 0.8); LK.flask(0, 0, 1, u); ctx.restore();
  LK.slam((TL.channel || 'Masti Lab').toUpperCase(), W / 2, 410, u, 0.15, { font: '400 150px Anton', ls: '8px' });
  text('MAZEDAAR SCIENCE', W / 2, 505, { font: '800 40px Poppins', ls: '6px', fill: '#FFFFFF', shadow: 12, alpha: clamp((u - 0.4) * 3) });
  const lk = EI.cue('end', 'like'), lc = lk + 0.45, sb = LK.num(p.at, EI.cue('end', 'subscribe')), scl = sb + 0.6;
  const LX = W / 2 - 330, SX = W / 2 + 250, BY = 690;
  if (u > lk - 0.2) {
    const liked = u > lc, bk = easeOutBack((u - lk + 0.2) / 0.4) * (u > lc && u < lc + 0.12 ? 0.92 : 1);
    ctx.save(); ctx.translate(LX, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-190 + 6, -62 + 10, 380, 124, 62); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-190, -62, 380, 124, 62); ctx.fill();
    const blue = '#1E88E5', tk = liked ? 1 + 0.25 * Math.max(0, 1 - (u - lc) / 0.3) : 1;
    ctx.save(); ctx.translate(-92, 4); ctx.scale(tk, tk); thumbIcon(0, 0, 0.78, liked ? blue : C.ink); ctx.restore();
    text('LIKE', 48, 4, { font: '900 58px Poppins', fill: liked ? blue : C.ink, ls: '2px' });
    ctx.restore();
  }
  if (u > sb - 0.2) {
    const done = u > scl, bk = easeOutBack((u - sb + 0.2) / 0.4) * (u > scl && u < scl + 0.12 ? 0.92 : 1);
    ctx.save(); ctx.translate(SX, BY); ctx.scale(bk, bk);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(-290 + 6, -62 + 10, 580, 124, 62); ctx.fill();
    ctx.fillStyle = done ? '#3B3F48' : '#FF0000'; ctx.beginPath(); ctx.roundRect(-290, -62, 580, 124, 62); ctx.fill();
    text(done ? 'SUBSCRIBED' : 'SUBSCRIBE', done ? 34 : 0, 4, { font: '900 54px Poppins', fill: '#fff', ls: '1px' });
    if (done) LK.tickMark(-212, 0, 0.95, '#2EE67A');
    ctx.restore();
  }
  if (u > lk - 0.1 && u < scl + 0.9) {
    let px, py;
    if (u < sb) { const a = ease((u - lk + 0.1) / 0.5); px = lerp(W / 2 + 120, LX + 40, a); py = lerp(1010, BY + 24, a) + (u > lc && u < lc + 0.15 ? 8 : 0); }
    else { const a = ease((u - sb) / 0.55); px = lerp(LX + 40, SX + 60, a); py = BY + 24 + (u > scl && u < scl + 0.15 ? 8 : 0); }
    LK.hand(px, py, 1 - ease((u - scl - 0.6) / 0.3));
  }
};
