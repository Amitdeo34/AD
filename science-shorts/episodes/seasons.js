'use strict';
/* Long video: "Garmi aur sardi kyun aati hai?" — hand-drawn scenes for engine/long.js (all other scenes are
   templates: see SCENES in episodes/seasons.py). S[scene](u, sc, t): u = seconds since the scene started.
   The orbit, tilt, torch, sun-angle, day-length, monsoon and calendar diagrams are drawn here; the Earth in
   them is a cartoon globe (SE.globe), not a map: the land shapes are only rough. */

const SE = (() => {
  // seconds from the scene start: a caption word (which = 0-based repeat) or 'lineN' (the start of the scene's n-th line)
  function cue(scene, word, which = 0) {
    const m = /^line(\d+)$/.exec(word);
    if (!m) return LK.cue(scene, word, which);
    const sc = TL.scenes[scene]; let k = 0;
    for (let i = sc.line; i < TL.lines.length && TL.lines[i].scene === scene; i++) if (++k === +m[1]) return TL.lines[i].s - sc.t0;
    return 1e9;
  }
  const D = Math.PI / 180;

  // ------------------------------------------------------------------ a cartoon globe
  // land as rough ellipses in (lat, lon, half-height, half-width) degrees; drawn as dots on an orthographic globe
  const LAND = [
    [20, 15, 16, 26], [2, 22, 12, 15], [-18, 26, 12, 10], [-30, 23, 5, 7],          // Africa
    [52, 18, 8, 22], [60, 60, 10, 30], [52, 95, 14, 40], [35, 105, 10, 18], [64, 130, 8, 30],   // Europe, Asia
    [24, 46, 8, 8], [21, 78, 9, 7], [14, 78, 5, 4], [27, 85, 4, 10],                // Arabia, India
    [14, 102, 6, 5], [0, 112, 4, 8], [-4, 138, 3, 6],                               // SE Asia, islands
    [-25, 134, 9, 15], [-41, 173, 4, 3],                                            // Australia, NZ
    [48, -100, 14, 26], [62, -125, 8, 25], [22, -100, 8, 10], [72, -40, 7, 14],      // N America, Greenland
    [-12, -58, 14, 14], [-35, -66, 10, 6],                                          // S America
  ];
  const DOTS = (() => {
    const out = [];
    for (const [la, lo, h, w] of LAND) {
      for (let a = la - h; a <= la + h; a += 3.2) for (let b = lo - w; b <= lo + w; b += 3.2) {
        const q = ((a - la) / h) ** 2 + ((b - lo) / w) ** 2;
        if (q <= 1) out.push([a, b]);
      }
    }
    return out;
  })();
  const PLACES = { bharat: [22, 79], australia: [-25, 134], equator: [0, 79] };
  // project (lat, lon) on a globe centred at 0,0 (axis vertical, before the tilt): [x, y, z(visible > 0)]
  function proj(lat, lon, r, phase) {
    const la = lat * D, lo = (lon - phase) * D;
    return [r * Math.cos(la) * Math.sin(lo), -r * Math.sin(la), Math.cos(la) * Math.cos(lo)];
  }
  // globe at (x, y), radius r. o: tilt (degrees, + = top to the right), phase (degrees of longitude facing us),
  // sun [sx, sy] (screen point the light comes from; night side shaded), axis (0..1 alpha), equator (alpha),
  // marks {bharat: alpha, australia: alpha}, alpha, caps
  function globe(x, y, r, o = {}) {
    const tilt = (o.tilt || 0) * D, phase = o.phase ?? 79, a = o.alpha ?? 1;
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a;
    LK.glow(x, y, r * 1.35, o.glowCol || '#6EC6FF', 0.35);
    ctx.translate(x, y); ctx.rotate(tilt);
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.clip();
    const g = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r);
    g.addColorStop(0, '#5EC3FF'); g.addColorStop(0.7, '#1E7FD6'); g.addColorStop(1, '#0D4C9A');
    ctx.fillStyle = g; ctx.fillRect(-r, -r, 2 * r, 2 * r);
    ctx.fillStyle = '#58B947';
    const dr = Math.max(1.5, r * 0.035);
    for (const [la, lo] of DOTS) {
      const [px, py, pz] = proj(la, lo, r, phase);
      if (pz <= 0.02) continue;
      ctx.beginPath(); ctx.ellipse(px, py, dr * (0.45 + 0.55 * pz), dr, 0, 0, TAU); ctx.fill();
    }
    // ice caps
    if (o.caps !== false) {
      ctx.fillStyle = '#F4FBFF';
      ctx.beginPath(); ctx.ellipse(0, -r, r * 0.42, r * 0.2, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0, r, r * 0.5, r * 0.24, 0, 0, TAU); ctx.fill();
    }
    if (o.equator) {
      ctx.save(); ctx.globalAlpha *= o.equator; ctx.strokeStyle = '#FF5252'; ctx.lineWidth = Math.max(3, r * 0.035);
      ctx.setLineDash([r * 0.09, r * 0.06]); ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.stroke(); ctx.restore();
    }
    // a soft shine
    const sh = ctx.createRadialGradient(-r * 0.4, -r * 0.45, 0, -r * 0.4, -r * 0.45, r * 0.7);
    sh.addColorStop(0, 'rgba(255,255,255,0.28)'); sh.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sh; ctx.fillRect(-r, -r, 2 * r, 2 * r);
    ctx.restore();
    // night side (in screen space: undo the tilt for the light direction)
    if (o.sun) {
      const ang = Math.atan2(o.sun[1] - y, o.sun[0] - x) - tilt, nx = Math.cos(ang), ny = Math.sin(ang);
      ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r + 1, 0, TAU); ctx.clip();
      const ng = ctx.createLinearGradient(nx * r, ny * r, -nx * r, -ny * r);
      ng.addColorStop(0, 'rgba(2,8,30,0)'); ng.addColorStop(0.46, 'rgba(2,8,30,0)'); ng.addColorStop(0.56, 'rgba(2,8,30,0.62)'); ng.addColorStop(1, 'rgba(2,8,30,0.72)');
      ctx.fillStyle = ng; ctx.fillRect(-r - 2, -r - 2, 2 * r + 4, 2 * r + 4);
      ctx.restore();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = Math.max(2, r * 0.02); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
    // the axis
    if (o.axis) {
      ctx.save(); ctx.globalAlpha *= o.axis; ctx.strokeStyle = o.axisCol || '#FFFFFF'; ctx.lineWidth = Math.max(3, r * 0.03);
      ctx.setLineDash([r * 0.1, r * 0.07]); const L = r * (o.axisLen || 1.38);
      ctx.beginPath(); ctx.moveTo(0, -L); ctx.lineTo(0, L); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = o.axisCol || '#FFFFFF'; ctx.beginPath(); ctx.moveTo(0, -L - r * 0.12); ctx.lineTo(-r * 0.07, -L + r * 0.02); ctx.lineTo(r * 0.07, -L + r * 0.02); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    // marked places (dots with a ring)
    for (const [k, al] of Object.entries(o.marks || {})) {
      if (al <= 0.01 || !PLACES[k]) continue;
      const [px, py, pz] = proj(PLACES[k][0], PLACES[k][1], r, phase);
      if (pz <= 0.05) continue;
      ctx.save(); ctx.globalAlpha *= al;
      const col = k === 'australia' ? '#FF7043' : '#FFD23F';
      circle(px, py, Math.max(6, r * 0.07), col, '#000', 3);
      ctx.restore();
    }
    ctx.restore();
  }
  // screen position of a place on a globe drawn with the same parameters
  function placeAt(x, y, r, o, key) {
    const tilt = (o.tilt || 0) * D, [px, py] = proj(PLACES[key][0], PLACES[key][1], r, o.phase ?? 79);
    return [x + px * Math.cos(tilt) - py * Math.sin(tilt), y + px * Math.sin(tilt) + py * Math.cos(tilt)];
  }

  // ------------------------------------------------------------------ cartoon pieces
  function sunIcon(x, y, r, t, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a;
    LK.glow(x, y, r * 3, '#FFE066', 0.5);
    ctx.translate(x, y); ctx.rotate(t * 0.25); ctx.fillStyle = '#FFC928';
    for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(r * 1.12, -r * 0.13); ctx.lineTo(r * 1.6 + 5 * Math.sin(t * 3 + i), 0); ctx.lineTo(r * 1.12, r * 0.13); ctx.closePath(); ctx.fill(); }
    ctx.rotate(-t * 0.25);
    const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
    g.addColorStop(0, '#FFF6B0'); g.addColorStop(0.6, '#FFD23F'); g.addColorStop(1, '#FFB000');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function snowflake(x, y, s, col = '#FFFFFF', lw = 6, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
    for (let k = 0; k < 6; k++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -s); ctx.moveTo(0, -s * 0.58); ctx.lineTo(-s * 0.3, -s * 0.88); ctx.moveTo(0, -s * 0.58); ctx.lineTo(s * 0.3, -s * 0.88); ctx.stroke(); }
    ctx.restore();
  }
  const PUFFS = [[-1.05, 0.22, 0.5], [-0.55, -0.12, 0.66], [0.05, -0.34, 0.8], [0.62, -0.08, 0.66], [1.08, 0.24, 0.48], [-0.2, 0.26, 0.62], [0.45, 0.28, 0.6]];
  function cloud(x, y, s, o = {}) {
    const a = o.alpha ?? 1; if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = o.shade || 'rgba(120,150,190,0.55)';
    for (const [px, py, r] of PUFFS) { ctx.beginPath(); ctx.arc(px * 100 + 8, py * 100 + 14, r * 100, 0, TAU); ctx.fill(); }
    ctx.fillStyle = o.fill || '#FFFFFF';
    for (const [px, py, r] of PUFFS) { ctx.beginPath(); ctx.arc(px * 100, py * 100, r * 100, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  function rain(x0, x1, y0, y1, t, a = 1, o = {}) {
    if (a <= 0.01) return;
    const R = rng(o.seed || 5), n = o.n || 40, sp = o.speed || 800;
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = o.col || 'rgba(140,210,255,0.95)'; ctx.lineWidth = o.lw || 5; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const x = x0 + R() * (x1 - x0), ph = R() * (y1 - y0), len = 24 + R() * 18, y = y0 + ((t * sp + ph) % (y1 - y0));
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - len * 0.15, y + len); ctx.stroke();
    }
    ctx.restore();
  }
  // thermometer: bottom bulb at (x, y), height h, level 0..1
  function thermo(x, y, h, level, col = '#FF4B3B', a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.roundRect(x - 20, y - h, 40, h, 20); ctx.fill();
    circle(x, y + 8, 34, 'rgba(255,255,255,0.95)');
    ctx.fillStyle = col; const lh = (h - 30) * clamp(level);
    ctx.beginPath(); ctx.roundRect(x - 9, y - lh - 6, 18, lh + 14, 9); ctx.fill(); circle(x, y + 8, 24, col);
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2;
    for (let k = 1; k < 6; k++) { const yy = y - 10 - k * (h - 30) / 6; ctx.beginPath(); ctx.moveTo(x + 8, yy); ctx.lineTo(x + 18, yy); ctx.stroke(); }
    ctx.restore();
  }
  // straight arrow with a head, drawn in to fraction q
  function arrow(x0, y0, x1, y1, q, col = '#FFFFFF', lw = 8) {
    if (q <= 0.01) return;
    const x = lerp(x0, x1, q), y = lerp(y0, y1, q), an = Math.atan2(y1 - y0, x1 - x0);
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - Math.cos(an) * lw * 1.5, y - Math.sin(an) * lw * 1.5); ctx.stroke();
    ctx.translate(x, y); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-lw * 3, -lw * 2); ctx.lineTo(-lw * 3, lw * 2); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // a curved arrow around a point (spin), radius rx/ry, from a0 to a1 (radians)
  function spinArrow(x, y, rx, ry, a0, a1, col = '#FFD23F', lw = 9, alpha = 1) {
    if (alpha <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, a0, a1); ctx.stroke();
    const hx = x + Math.cos(a1) * rx, hy = y + Math.sin(a1) * ry, tx = -Math.sin(a1) * rx, ty = Math.cos(a1) * ry, tl = Math.hypot(tx, ty);
    const ux = tx / tl, uy = ty / tl;
    ctx.beginPath(); ctx.moveTo(hx + ux * lw * 2.4, hy + uy * lw * 2.4); ctx.lineTo(hx - uy * lw * 1.8, hy + ux * lw * 1.8); ctx.lineTo(hx + uy * lw * 1.8, hy - ux * lw * 1.8); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // white chip with a coloured outline (for diagram labels)
  function tagL(str, x, y, u, a, col = '#0B5FA5', size = 38, o = {}) { chip(str, x, y, u, a, Object.assign({ bg: '#FFFFFF', fg: col, size, line: col }, o)); }
  // sky gradient
  function sky(top, bot, y0 = 0, y1 = H, x0 = 0, x1 = W) {
    const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bot);
    ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  }
  // a little house and a tree on the ground line gy (for the sun-angle panels); shadow length sl (px, to the right)
  function house(x, gy, s, sl) {
    ctx.save();
    if (sl) { ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.beginPath(); ctx.moveTo(x - 40 * s, gy); ctx.lineTo(x + 40 * s, gy); ctx.lineTo(x + 40 * s + sl, gy + 6); ctx.lineTo(x - 40 * s + sl * 0.9, gy + 6); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#FFCC80'; ctx.fillRect(x - 40 * s, gy - 60 * s, 80 * s, 60 * s);
    ctx.fillStyle = '#E35D3A'; ctx.beginPath(); ctx.moveTo(x - 52 * s, gy - 56 * s); ctx.lineTo(x, gy - 100 * s); ctx.lineTo(x + 52 * s, gy - 56 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7A4A2A'; ctx.fillRect(x - 10 * s, gy - 34 * s, 20 * s, 34 * s);
    ctx.restore();
  }
  function tree(x, gy, s, sl) {
    ctx.save();
    if (sl) { ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.beginPath(); ctx.ellipse(x + sl * 0.5, gy + 3, Math.abs(sl) * 0.5 + 12, 7, 0, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#7A5230'; ctx.fillRect(x - 7 * s, gy - 60 * s, 14 * s, 60 * s);
    circle(x, gy - 80 * s, 38 * s, '#3FA34D'); circle(x - 24 * s, gy - 62 * s, 26 * s, '#358F42'); circle(x + 24 * s, gy - 62 * s, 26 * s, '#358F42');
    ctx.restore();
  }
  return { cue, globe, placeAt, sunIcon, snowflake, cloud, rain, thermo, arrow, spinArrow, tagL, sky, house, tree, D };
})();

// ======================================================================= hook: May (hot) and January (cold), side by side
S.hook = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => SE.cue('hook', w, n);
  LK.space(t, { tint: '#FF7043' });
  const jan = c('january') - 0.15, su = c('suraj') - 0.1;
  const pan = (key, box, a, cam, line) => {
    if (u < a) return;
    const k = LK.pop(u, a, 0.45), [x, y, w, h] = box;
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); ctx.translate(-x - w / 2, -y - h / 2);
    LK.framed(key, box, u - a, d, { cam, line, lw: 6, r: 26 });
    ctx.restore();
  };
  pan('hot', [110, 150, 820, 560], 0.15, [[0.45, 0.5, 1.15], [0.42, 0.5, 1.3]], '#FFB300');
  pan('cold', [990, 150, 820, 560], jan, [[0.5, 0.5, 1.0], [0.48, 0.52, 1.1]], '#9FD4FF');
  // labels on the panels
  if (u > 0.4) {
    chip('MAY', 230, 210, u, 0.4, { bg: '#FFB300', fg: C.ink, size: 52 });
    SE.thermo(840, 620, 300, 0.2 + 0.75 * ease((u - 0.6) / 1.2), '#FF4B3B', LK.fin(u, 0.5));
    chip('GARMI!', 520, 640, u, c('garmi'), { bg: C.red, fg: '#fff', size: 56, rot: -0.04 });
  }
  if (u > jan) {
    chip('JANUARY', 1150, 210, u, jan + 0.1, { bg: '#9FD4FF', fg: C.ink, size: 52 });
    SE.thermo(1720, 620, 300, 0.75 - 0.6 * ease((u - jan - 0.2) / 1.2), '#2F7BFF', LK.fin(u, jan + 0.1));
    SE.snowflake(1720, 330, 46, '#FFFFFF', 8, LK.fin(u, c('sardi')));
    chip('SARDI!', 1400, 640, u, c('sardi'), { bg: '#2F7BFF', fg: '#fff', size: 56, rot: 0.04 });
  }
  // the same Sun over both
  if (u > su) {
    const k = LK.pop(u, su, 0.5);
    ctx.save(); ctx.fillStyle = `rgba(3,6,14,${0.45 * clamp((u - su) / 0.4)})`; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.translate(W / 2, 420); ctx.scale(k, k);
    LK.glow(0, 0, 330, '#FF9800', 0.5);
    LK.cutDraw('sun', 0, 0, 380, {});
    ctx.restore();
    chip('SURAJ TOH WAHI HAI!', W / 2, 165, u, su + 0.2, { bg: C.yellow, fg: C.ink, size: 50 });
    LK.slam('MAUSAM KYUN BADALTA HAI?', W / 2, 760, u, c('mausam') - 0.05, { font: '400 104px Anton', fill: '#fff', ls: '2px', lw: 14 });
  }
};

// ======================================================================= the orbit seen from above: the wrong idea, then the truth
// k: 0 = the exaggerated oval of the wrong idea, 1 = the real, almost round orbit
function seOrbitPos(ang, k) {
  const CX = 960, CY = 470;
  const rx = lerp(560, 330, k), ry = lerp(250, 328, k), off = lerp(330, 6, k);   // the Sun sits at the left focus
  return [CX + Math.cos(ang) * rx, CY + Math.sin(ang) * ry, CX - off, CY];
}
function seOrbit(u, t, k, o = {}) {
  LK.space(t, { tint: '#3F51B5' });
  const [, , SX, SY] = seOrbitPos(0, k);
  // the path
  ctx.save(); ctx.strokeStyle = o.pathCol || 'rgba(160,200,255,0.6)'; ctx.lineWidth = 4; ctx.setLineDash([16, 14]);
  ctx.beginPath(); for (let i = 0; i <= 120; i++) { const [x, y] = seOrbitPos(i / 120 * TAU, k); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  ctx.restore();
  // the Sun
  LK.glow(SX, SY, 300, '#FF9800', 0.45);
  LK.cutDraw('sun', SX, SY, 230 * (1 + 0.02 * Math.sin(t)), {});
  return [SX, SY];
}

S.myth = (u, sc, t) => {
  const c = (w, n = 0) => SE.cue('myth', w, n);
  const [SX, SY] = seOrbit(u, t, 0);
  // Earth goes round the oval: near the Sun (left) = "garmi?", far (right) = "sardi?"
  const ang = Math.PI + (u - c('garmi') + 0.4) * 1.1;
  const [ex, ey] = seOrbitPos(ang, 0);
  const near = clamp((Math.hypot(ex - SX, ey - SY) - 120) / 520);
  LK.glow(ex, ey, 120, near < 0.5 ? '#FF7043' : '#4FC3F7', 0.5 * Math.abs(near - 0.5) * 2);
  SE.globe(ex, ey, 52, { phase: 79 + u * 40, sun: [SX, SY] });
  const [lx, ly] = seOrbitPos(Math.PI, 0), [rx, ry] = seOrbitPos(0, 0);
  SE.tagL('PAAS = GARMI?', lx + 40, ly - 120, u, c('paas'), '#D84315', 42);
  SE.tagL('DOOR = SARDI?', rx - 60, ry - 120, u, c('door'), '#1565C0', 42);
  // a thought bubble: "many people think..."
  const q = LK.pop(u, 0.3, 0.5);
  ctx.save(); ctx.translate(1450, 160); ctx.scale(q, q);
  ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.roundRect(-300, -62, 600, 124, 60); ctx.fill();
  circle(-210, 92, 22, 'rgba(255,255,255,0.95)'); circle(-250, 130, 12, 'rgba(255,255,255,0.95)');
  text('BAHUT LOG SOCHTE HAIN...', 0, 4, { font: '900 40px Poppins', fill: C.ink });
  ctx.restore();
  text('(SAMAJHNE KE LIYE RAASTA BADHA-CHADHA KAR DIKHAYA HAI)', W / 2, 875, { font: '600 24px Poppins', ls: '2px', fill: 'rgba(255,255,255,0.7)', alpha: LK.fin(u, 1.0) });
};

S.orbit = (u, sc, t) => {
  const c = (w, n = 0) => SE.cue('orbit', w, n);
  const lagbhag = c('lagbhag') - 0.4, k = ease((u - lagbhag) / 1.6);
  const [SX, SY] = seOrbit(u, t, k);
  // "galat!" stamp over the oval at the start
  const no = c('nahi') - 0.1, jan = c('january') - 0.2, jul = c('july') - 0.2;
  // the Earth: at January (closest, next to the Sun) during line 1, then travels to July (farthest)
  let ang = Math.PI;
  if (u > jul) ang = Math.PI + Math.PI * ease((u - jul) / 1.6);
  if (u > c('line3') - 0.2) ang = Math.PI * 2 + (u - c('line3') + 0.2) * 0.5;
  const [ex, ey] = seOrbitPos(ang, k);
  // closest and farthest markers
  const [jx, jy] = seOrbitPos(Math.PI, k), [fx, fy] = seOrbitPos(0, k);
  if (u > jan) { circle(jx, jy, 12, C.yellow, '#000', 3); }
  if (u > jul) { circle(fx, fy, 12, '#9FD4FF', '#000', 3); }
  SE.globe(ex, ey, 56, { phase: 79 + u * 40, sun: [SX, SY], marks: { bharat: 1 } });
  // labels (above / below the markers; they follow the orbit while it rounds out)
  const until2 = c('line3') - 0.3;
  if (u > jan) {
    ctx.save(); ctx.globalAlpha *= LK.fout(u, until2);
    SE.tagL('JANUARY: SABSE PAAS', jx + 20, jy - 150, u, jan, '#B26A00', 40);
    chip('BHARAT MEIN SARDI!', jx + 20, jy + 150, u, c('bharat') - 0.1, { bg: '#2F7BFF', fg: '#fff', size: 40 });
    SE.snowflake(jx - 268, jy + 150, 26, '#FFFFFF', 6, LK.fin(u, c('bharat')));
    ctx.restore();
  }
  if (u > jul) {
    ctx.save(); ctx.globalAlpha *= LK.fout(u, until2);
    SE.tagL('JULY: SABSE DOOR', fx - 40, fy - 150, u, jul + 0.6, '#1565C0', 40);
    chip('PAR SARDI NAHI!', fx - 40, fy + 150, u, c('sardi', 1) - 0.1, { bg: '#FF7043', fg: '#fff', size: 40 });
    ctx.restore();
  }
  // the stamp
  if (u > no && u < lagbhag + 0.4) {
    const s = LK.pop(u, no, 0.35), out = 1 - clamp((u - jan + 0.3) / 0.4);
    if (out > 0) {
      ctx.save(); ctx.globalAlpha *= out; ctx.translate(W / 2, 300); ctx.rotate(-0.12); ctx.scale(s * 1.1, s * 1.1);
      ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.beginPath(); ctx.roundRect(-260, -80, 520, 160, 22); ctx.stroke();
      text('GALAT SOCH!', 0, 6, { font: '400 110px Anton', fill: C.red, ls: '4px' });
      ctx.restore();
    }
  }
  // line 3: almost round, a tiny difference
  if (u > lagbhag) {
    chip('RAASTA LAGBHAG GOL!', W / 2, 135, u, lagbhag + 0.6, { bg: C.yellow, fg: C.ink, size: 50, until: c('line4') - 0.3 });
    SE.tagL('DOORI KA FARAK BAHUT CHHOTA', W / 2, 840, u, c('farak'), '#1565C0', 38, { until: c('line4') - 0.3 });
  }
  // line 4: not the distance! then why?
  const m = c('line4') - 0.1;
  if (u > m) {
    chip('MAUSAM ≠ SURAJ SE DOORI', W / 2, 135, u, m + 0.1, { bg: C.red, fg: '#fff', size: 50 });
    const kq = c('kyun') - 0.1;
    if (u > kq) {
      const s = LK.pop(u, kq, 0.4);
      ctx.save(); ctx.translate(1560, 470); ctx.scale(s, s);
      text('?', 0, 0, { font: '400 300px Anton', fill: C.yellow, stroke: '#000', lw: 16 });
      ctx.restore();
      chip('TOH PHIR KYUN?', 1560, 690, u, kq + 0.15, { bg: '#fff', fg: C.ink, size: 46 });
    }
  }
};

// ======================================================================= the tilt: spinning like a top, the axis, 23.5 degrees
function seTop(x, y, s, t, a) {         // a spinning top (lattu)
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(0.12 * Math.sin(t * 3));
  ctx.fillStyle = '#C0392B'; ctx.beginPath(); ctx.moveTo(-90, -30); ctx.quadraticCurveTo(0, -95, 90, -30); ctx.lineTo(0, 110); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.moveTo(-90, -30); ctx.quadraticCurveTo(0, -95, 90, -30); ctx.lineTo(0, 110); ctx.closePath(); ctx.clip();
  for (let i = 0; i < 6; i++) { const x0 = ((i * 50 + t * 260) % 300) - 150; ctx.fillStyle = i % 2 ? '#F1C40F' : '#2E86DE'; ctx.fillRect(x0, -100, 22, 220); }
  ctx.restore();
  ctx.fillStyle = '#6D4C41'; ctx.fillRect(-8, -110, 16, 40); ctx.fillStyle = '#9E9E9E'; ctx.beginPath(); ctx.moveTo(-6, 100); ctx.lineTo(6, 100); ctx.lineTo(0, 130); ctx.closePath(); ctx.fill();
  ctx.restore();
  SE.spinArrow(x, y - 55 * s, 120 * s, 30 * s, 0.4, Math.PI * 1.6, '#FFD23F', 8, a);
}
S.tilt = (u, sc, t) => {
  const c = (w, n = 0) => SE.cue('tilt', w, n);
  LK.space(t, { tint: '#1E88E5' });
  const GX = 760, GY = 480, R = 270;
  const ln = c('line'), ax = clamp((u - ln + 0.2) / 0.8);
  const jh = c('khadi') - 0.3, tq = ease((u - jh) / 1.4), tilt = 23.5 * tq;   // tilts as the voice says it is not upright
  // spin arrow around the globe (it spins like a top)
  SE.spinArrow(GX, GY - R * 0.62, R * 0.95, R * 0.22, 0.25, Math.PI * 0.75, '#FFD23F', 10, LK.fin(u, c('ghoomti') - 0.2) * (1 - 0.6 * tq));
  // vertical reference line once it tilts
  if (tq > 0) {
    ctx.save(); ctx.globalAlpha *= 0.6 * tq; ctx.strokeStyle = '#9FD4FF'; ctx.lineWidth = 4; ctx.setLineDash([10, 12]);
    ctx.beginPath(); ctx.moveTo(GX, GY - R * 1.5); ctx.lineTo(GX, GY + R * 1.5); ctx.stroke(); ctx.restore();
  }
  SE.globe(GX, GY, R, { tilt, phase: 40 + u * 18, axis: ax, axisLen: 1.4, caps: true });
  // north / south labels at the ends of the axis
  const tr = tilt * SE.D, nx = GX + Math.sin(tr) * R * 1.62, ny = GY - Math.cos(tr) * R * 1.62;
  SE.tagL('NORTH POLE', nx + 150, ny + 10, u, c('north'), '#0B5FA5', 36);
  SE.tagL('SOUTH POLE', GX - Math.sin(tr) * R * 1.55 - 150, GY + Math.cos(tr) * R * 1.55 - 20, u, c('south'), '#0B5FA5', 36);
  // the angle
  if (tq > 0.05) {
    ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(GX, GY, R * 1.32, -Math.PI / 2, -Math.PI / 2 + tr); ctx.stroke(); ctx.restore();
    // the number sits left of the upright line, clear of the NORTH POLE tag at the axis tip
    chip('23.5°', GX - 120, GY - R * 1.32 - 22, u, Math.max(jh + 1.2, c('teis') - 0.2), { bg: C.yellow, fg: C.ink, size: 54 });
  }
  // right side: the top, the name of the axis, the tilt
  seTop(1520, 430, 1.25, t, LK.fin(u, c('lattu') - 0.2) * (1 - clamp((u - c('dhuri') + 0.4) / 0.4)));
  chip('LATTU KI TARAH!', 1520, 690, u, c('lattu'), { bg: '#fff', fg: C.ink, size: 44, until: c('dhuri') - 0.4 });
  if (u > c('dhuri') - 0.2) {
    const k = LK.pop(u, c('dhuri') - 0.2, 0.45);
    ctx.save(); ctx.translate(1500, 300); ctx.scale(k, k);
    LK.panel(-300, -90, 600, 180, 1, { r: 26, fill: 'rgba(5,25,55,0.82)', line: '#9FE3FF', lw: 4 });
    text('DHURI = AXIS', 0, -22, { font: '400 76px Anton', ls: '2px', fill: '#fff' });
    text('NORTH POLE SE SOUTH POLE TAK', 0, 48, { font: '800 28px Poppins', ls: '1px', fill: C.yellow });
    ctx.restore();
  }
  const lg = Math.max(jh + 0.6, c('lagbhag') - 0.2);
  if (u > lg) {
    const k = LK.pop(u, lg, 0.45);
    ctx.save(); ctx.translate(1500, 590); ctx.scale(k, k);
    LK.panel(-300, -90, 600, 180, 1, { r: 26, fill: 'rgba(60,40,0,0.82)', line: C.yellow, lw: 4 });
    text('LAGBHAG 23.5°', 0, -22, { font: '400 76px Anton', ls: '2px', fill: C.yellow });
    text('PRITHVI JHUKI HUI HAI!', 0, 48, { font: '800 30px Poppins', ls: '1px', fill: '#fff' });
    ctx.restore();
  }
};

// ======================================================================= one year round the Sun; the tilt keeps pointing the same way
// Seen a little from above the north side: the Earth goes June (left) -> September (front) -> December (right) -> March (back).
const SE_YEAR = { CX: 960, CY: 522, RX: 620, RY: 212 };
function seYearPos(ang) { return [SE_YEAR.CX + Math.cos(ang) * SE_YEAR.RX, SE_YEAR.CY + Math.sin(ang) * SE_YEAR.RY]; }
S.year = (u, sc, t) => {
  const c = (w, n = 0) => SE.cue('year', w, n);
  LK.space(t, { tint: '#3F51B5' });
  const { CX, CY, RX, RY } = SE_YEAR;
  const L2 = c('line2') - 0.2, jun = c('june') - 0.2, dec = c('december') - 0.2;
  const path = (a0, a1) => { ctx.save(); ctx.strokeStyle = 'rgba(160,200,255,0.55)'; ctx.lineWidth = 4; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.ellipse(CX, CY, RX, RY, 0, a0, a1); ctx.stroke(); ctx.restore(); };
  const fixed = [[Math.PI, 'JUNE', 'jun'], [Math.PI / 2, 'SEPTEMBER', 'sep'], [0, 'DECEMBER', 'dec'], [-Math.PI / 2, 'MARCH', 'mar']];
  const show4 = clamp((u - L2) / 0.6), hl = u > dec ? 'dec' : u > jun ? 'jun' : null;
  const axCol = u > L2 && u < jun ? C.yellow : '#FFFFFF';
  const earthAt = (ang, name, key) => {
    const [x, y] = seYearPos(ang), big = hl === key;
    const dim = hl && !big ? 0.35 : 1, rr = (key === 'mar' ? 56 : 70) * (big ? 1 + 0.4 * clamp(LK.pop(u, key === 'jun' ? jun : dec, 0.5)) : 1);
    SE.globe(x, y, rr, { tilt: 23.5, phase: 79, sun: [CX, CY], axis: 1, axisLen: 1.5, axisCol: axCol, alpha: show4 * dim, marks: { bharat: big ? 1 : 0 } });
    const side = key === 'sep' || key === 'mar';
    text(name, side ? x + rr + 30 : x, side ? y : y + rr + 58, { font: '400 44px Anton', ls: '3px', align: side ? 'left' : 'center', fill: big ? C.yellow : '#fff', stroke: '#000', lw: 8, alpha: show4 * dim });
  };
  // back half of the path, the March Earth (behind the Sun), the Sun, the front half and the other Earths
  path(Math.PI, TAU);
  if (show4 > 0) earthAt(-Math.PI / 2, 'MARCH', 'mar');
  LK.glow(CX, CY, 330, '#FF9800', 0.45);
  LK.cutDraw('sun', CX, CY, 240 * (1 + 0.02 * Math.sin(t)), {});
  path(0, Math.PI);
  if (show4 > 0) for (const [ang, name, key] of fixed) if (key !== 'mar') earthAt(ang, name, key);
  // line 1: one trip round the Sun
  if (u < L2 + 0.3) {
    const r0 = 0.3, r1 = Math.max(r0 + 1, L2 - 0.3), rq = ease((u - r0) / (r1 - r0)), ang = Math.PI - rq * TAU * 0.999;
    ctx.save(); ctx.strokeStyle = 'rgba(255,210,63,0.85)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    if (rq > 0.002) { ctx.beginPath(); ctx.ellipse(CX, CY, RX, RY, 0, ang, Math.PI); ctx.stroke(); }
    ctx.restore();
    const [x, y] = seYearPos(ang);
    SE.globe(x, y, 70, { tilt: 23.5, phase: 79 + u * 60, sun: [CX, CY], axis: LK.fin(u, 0.2), axisLen: 1.5, alpha: 1 - clamp((u - L2) / 0.3) });
    chip('1 SAAL = SURAJ KA 1 CHAKKAR', W / 2, 140, u, c('saal') - 0.1, { bg: C.yellow, fg: C.ink, size: 46, until: L2 - 0.2 });
  }
  // line 2: every axis points the same way
  chip('JHUKAAV HAMESHA EK HI TARAF!', W / 2, 140, u, c('jhukaav') - 0.1, { bg: '#fff', fg: C.ink, size: 46, until: jun - 0.3 });
  // June: our half leans toward the Sun -> summer; December: away -> winter
  const call = (key, a, x, title, sub, col, icon) => {
    if (u < a) return;
    const k = LK.pop(u, a, 0.45), out = key === 'jun' ? 1 - clamp((u - dec + 0.3) / 0.3) : 1;
    if (out <= 0) return;
    ctx.save(); ctx.globalAlpha *= out; ctx.translate(x, 168); ctx.scale(k, k);
    LK.panel(-330, -70, 660, 140, 1, { r: 24, fill: 'rgba(5,12,30,0.85)', line: col, lw: 5 });
    text(title, 30, -20, { font: '400 58px Anton', ls: '2px', fill: col });
    text(sub, 30, 36, { font: '800 25px Poppins', ls: '1px', fill: '#fff' });
    if (icon === 'sun') SE.sunIcon(-262, -6, 32, t); else SE.snowflake(-262, -6, 40, '#BFE6FF', 8);
    ctx.restore();
  };
  call('jun', jun + 0.3, 480, 'GARMIYAAN!', 'BHARAT WALA HISSA SURAJ KI TARAF', '#FFB300', 'sun');
  call('dec', dec + 0.3, 1440, 'SARDI!', 'BHARAT WALA HISSA SURAJ SE DOOR', '#9FD4FF', 'snow');
};

// ======================================================================= a torch on paper: straight = small bright spot, slanted = big dim patch
S.torch = (u, sc, t) => {
  const c = (w, n = 0) => SE.cue('torch', w, n);
  LK.space(t, { tint: '#FFB300' });
  const tq = ease((u - c('tirchha') + 0.3) / 1.2), ang = -40 * SE.D * tq;     // the torch tips over
  // ---- left: side view (a table, the paper, the torch above it)
  const TX = 380, TY = 330, PY = 700, half = 13 * SE.D;
  ctx.fillStyle = '#6B4A2E'; ctx.fillRect(60, PY + 14, 920, 40); ctx.fillStyle = '#8A6240'; ctx.fillRect(60, PY + 6, 920, 12);
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(100, PY - 4, 840, 12);
  const on = LK.fin(u, c('chamkao') - 0.3, 0.3);
  const hit = (a) => TX + Math.tan(-a) * (PY - TY);
  const xa = hit(ang + half), xb = hit(ang - half), w0 = 2 * Math.tan(half) * (PY - TY), wNow = Math.abs(xb - xa);
  if (on > 0) {
    ctx.save(); ctx.globalAlpha *= on;
    const g = ctx.createLinearGradient(TX, TY, (xa + xb) / 2, PY);
    g.addColorStop(0, 'rgba(255,240,150,0.75)'); g.addColorStop(1, `rgba(255,230,120,${lerp(0.55, 0.25, tq)})`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(TX - 30 * Math.cos(ang), TY - 30 * Math.sin(ang)); ctx.lineTo(TX + 30 * Math.cos(ang), TY + 30 * Math.sin(ang));
    ctx.lineTo(Math.max(xa, xb), PY); ctx.lineTo(Math.min(xa, xb), PY); ctx.closePath(); ctx.fill();
    ctx.fillStyle = `rgba(255,220,40,${lerp(1, 0.5, tq)})`; ctx.fillRect(Math.min(xa, xb), PY - 6, wNow, 14);
    ctx.restore();
  }
  // the torch body above its head (TX, TY), tipped by ang
  ctx.save(); ctx.translate(TX, TY); ctx.rotate(ang);
  ctx.fillStyle = '#E53935'; ctx.beginPath(); ctx.roundRect(-30, -230, 60, 180, 14); ctx.fill();
  ctx.fillStyle = '#B71C1C'; ctx.fillRect(-30, -190, 60, 14);
  ctx.fillStyle = '#FFD23F'; ctx.beginPath(); ctx.roundRect(-12, -160, 24, 36, 6); ctx.fill();
  ctx.fillStyle = '#9E9E9E'; ctx.beginPath(); ctx.moveTo(-30, -52); ctx.lineTo(30, -52); ctx.lineTo(44, 0); ctx.lineTo(-44, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = on > 0 ? '#FFF7C2' : '#E0E0E0'; ctx.fillRect(-44, -6, 88, 8);
  ctx.restore();
  text('KAAGAZ', 520, PY + 100, { font: '400 44px Anton', ls: '3px', fill: '#fff', alpha: LK.fin(u, c('kaagaz')) });
  chip('SEEDHI ROSHNI', 760, 220, u, c('seedha') - 0.1, { bg: '#fff', fg: C.ink, size: 40, until: c('tirchha') - 0.2 });
  chip('TIRCHHI ROSHNI', 760, 220, u, c('tirchha'), { bg: '#fff', fg: C.ink, size: 40 });
  // ---- right: the paper seen from above, with the light patch
  const PX0 = 1080, PY0 = 230, PW = 700, PH = 520;
  ctx.save(); ctx.globalAlpha *= LK.fin(u, 0.3, 0.5);
  ctx.fillStyle = '#FDFDF6'; ctx.beginPath(); ctx.roundRect(PX0, PY0, PW, PH, 10); ctx.fill();
  ctx.strokeStyle = 'rgba(80,130,200,0.35)'; ctx.lineWidth = 2;
  for (let x = PX0 + 35; x < PX0 + PW; x += 35) { ctx.beginPath(); ctx.moveTo(x, PY0); ctx.lineTo(x, PY0 + PH); ctx.stroke(); }
  for (let y = PY0 + 35; y < PY0 + PH; y += 35) { ctx.beginPath(); ctx.moveTo(PX0, y); ctx.lineTo(PX0 + PW, y); ctx.stroke(); }
  ctx.restore();
  if (on > 0) {
    const R0 = 80, rx = R0 * wNow / w0, ry = R0 * (1 + 0.15 * tq);
    const cx = PX0 + PW / 2 + ((xa + xb) / 2 - TX) * 0.45, cy = PY0 + PH / 2, a0 = lerp(0.98, 0.42, tq);
    ctx.save(); ctx.globalAlpha *= on; ctx.beginPath(); ctx.roundRect(PX0, PY0, PW, PH, 10); ctx.clip();
    ctx.translate(cx, cy); ctx.scale(rx / ry, 1);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, ry * 1.1);
    g.addColorStop(0, `rgba(255,200,0,${a0})`); g.addColorStop(0.8, `rgba(255,200,0,${a0 * 0.85})`); g.addColorStop(1, 'rgba(255,200,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, ry * 1.1, 0, TAU); ctx.fill();
    ctx.restore();
  }
  text('KAAGAZ, UPAR SE', PX0 + PW / 2, PY0 - 40, { font: '800 30px Poppins', ls: '2px', fill: 'rgba(255,255,255,0.85)', alpha: LK.fin(u, 0.5) });
  chip('CHHOTA, TEZ GOLA', PX0 + PW / 2, PY0 + PH + 60, u, c('chhota'), { bg: C.yellow, fg: C.ink, size: 44, until: c('tirchha') - 0.2 });
  chip('BADA, HALKA DHABBA', PX0 + PW / 2, PY0 + PH + 60, u, c('phail'), { bg: '#FF8A65', fg: C.ink, size: 44 });
};

// ======================================================================= the Sun high (summer) and low (winter): the same sunlight, on a small or a big patch
S.sunangle = (u, sc, t) => {
  const c = (w, n = 0) => SE.cue('sunangle', w, n);
  const sa = c('sardiyon') - 0.3, wq = LK.fin(u, sa, 0.5);
  const GY = 760, mid = W / 2;
  const panel = (x0, x1, summer, a) => {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.rect(x0, 0, x1 - x0, H); ctx.clip();
    SE.sky(summer ? '#2F95E8' : '#7FA7C9', summer ? '#BFE9FF' : '#DCE7EF', 0, GY, x0, x1);
    const gg = ctx.createLinearGradient(0, GY, 0, H); gg.addColorStop(0, summer ? '#6CC04A' : '#9DB38A'); gg.addColorStop(1, summer ? '#2E7D32' : '#5B7050');
    ctx.fillStyle = gg; ctx.fillRect(x0, GY, x1 - x0, H - GY);
    const cx = (x0 + x1) / 2, el = (summer ? 75 : 28) * SE.D, dx = Math.cos(el), dy = Math.sin(el);
    const hitX = cx + (summer ? 60 : 120), foot = 180 / dy, D = 560, len = 420;
    SE.house(x0 + 170, GY, 1.0, summer ? 18 : 150);
    SE.tree(x1 - 70, GY, 1.0, summer ? 12 : 110);
    SE.sunIcon(hitX - dx * D, GY - dy * D, 58, t);
    // the lit patch on the ground, then a bundle of parallel rays
    const pq = LK.fin(u, summer ? c('seedhi') : c('tirchhi'), 0.5);
    ctx.save(); ctx.globalAlpha *= pq; ctx.fillStyle = summer ? 'rgba(255,214,0,0.95)' : 'rgba(255,214,0,0.45)';
    ctx.beginPath(); ctx.ellipse(hitX, GY + 18, foot / 2, 20, 0, 0, TAU); ctx.fill(); ctx.restore();
    const rq = LK.fin(u, summer ? c('seedhi') - 0.4 : sa + 0.4, 0.6);
    for (let i = 0; i < 4; i++) {
      const ex = hitX + (i / 3 - 0.5) * foot * 0.9, ey = GY - 4;
      SE.arrow(ex - dx * len, ey - dy * len, ex, ey, rq, summer ? '#FFC928' : '#FFE38A', 8);
    }
    ctx.restore();
  };
  panel(0, mid, true, 1);
  panel(mid, W, false, wq);
  if (wq <= 0) { ctx.fillStyle = 'rgba(3,6,14,0.75)'; ctx.fillRect(mid, 0, mid, H); text('?', mid + mid / 2, 450, { font: '400 220px Anton', fill: 'rgba(255,255,255,0.25)' }); }
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(mid - 4, 0, 8, H);
  chip('GARMIYON MEIN', mid / 2, 125, u, 0.2, { bg: '#FFB300', fg: C.ink, size: 46 });
  chip('SEEDHI DHOOP', mid / 2, 850, u, c('seedhi'), { bg: '#fff', fg: '#B26A00', size: 42, line: '#FFB300' });
  chip('ZYAADA GARMI', 790, 470, u, c('zyaada'), { bg: C.red, fg: '#fff', size: 40 });
  chip('SARDIYON MEIN', mid + mid / 2, 125, u, sa + 0.1, { bg: '#9FD4FF', fg: C.ink, size: 46 });
  chip('TIRCHHI DHOOP, PHAILI HUI', mid + mid / 2, 850, u, c('tirchhi'), { bg: '#fff', fg: '#1565C0', size: 40, line: '#2F7BFF' });
  chip('KAM GARMI', 1700, 380, u, c('kam'), { bg: '#2F7BFF', fg: '#fff', size: 40 });
};

// ======================================================================= long summer days, short winter days; 21 June
S.days = (u, sc, t) => {
  const c = (w, n = 0) => SE.cue('days', w, n);
  LK.space(t, { tint: '#FFB300' });
  const sa = c('sardiyon') - 0.3, wq = LK.fin(u, sa, 0.5);
  // two skies: a high, long sun path and a low, short one
  const box = (x0, summer, a) => {
    if (a <= 0.01) return;
    const w = 820, y0 = 170, h = 460, cx = x0 + w / 2, gy = y0 + h - 40;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.beginPath(); ctx.roundRect(x0, y0, w, h, 26); ctx.save(); ctx.clip();
    SE.sky(summer ? '#2F95E8' : '#7FA7C9', summer ? '#CDEFFF' : '#E3ECF2', y0, gy, x0, x0 + w);
    ctx.fillStyle = summer ? '#5DB64A' : '#94AA82'; ctx.fillRect(x0, gy, w, 60);
    // the sun's path across the sky
    const span = summer ? 360 : 230, top = summer ? 300 : 150;
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 5; ctx.setLineDash([14, 12]);
    ctx.beginPath(); ctx.ellipse(cx, gy, span, top, 0, Math.PI, TAU); ctx.stroke(); ctx.setLineDash([]);
    const ph = ((u * 0.22) % 1), ang = Math.PI + ph * Math.PI;
    SE.sunIcon(cx + Math.cos(ang) * span, gy + Math.sin(ang) * top, 34, t);
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3; ctx.stroke();
    // the day / night bar: 24 hours
    const by = y0 + h + 50, dayF = summer ? 0.58 : 0.42, bw = w;
    ctx.fillStyle = '#FFD23F'; ctx.beginPath(); ctx.roundRect(x0, by, bw * dayF, 70, [20, 0, 0, 20]); ctx.fill();
    ctx.fillStyle = '#1A237E'; ctx.beginPath(); ctx.roundRect(x0 + bw * dayF, by, bw * (1 - dayF), 70, [0, 20, 20, 0]); ctx.fill();
    text(summer ? 'LAMBA DIN' : 'CHHOTA DIN', x0 + bw * dayF / 2, by + 37, { font: '400 40px Anton', ls: '2px', fill: C.ink });
    text(summer ? 'CHHOTI RAAT' : 'LAMBI RAAT', x0 + bw * dayF + bw * (1 - dayF) / 2, by + 37, { font: '400 40px Anton', ls: '2px', fill: '#fff' });
    ctx.restore();
  };
  box(110, true, LK.fin(u, 0.2, 0.5));
  box(990, false, wq);
  chip('GARMIYON MEIN', 520, 130, u, 0.3, { bg: '#FFB300', fg: C.ink, size: 44 });
  chip('SARDIYON MEIN', 1400, 130, u, sa + 0.1, { bg: '#9FD4FF', fg: C.ink, size: 44 });
  chip('ZYAADA GHANTE DHOOP!', 520, 360, u, c('ghante') - 0.2, { bg: '#fff', fg: '#B26A00', size: 40, line: '#FFB300' });
  // 21 June: a calendar page
  const j = c('ikkees') - 0.3;
  if (u > j) {
    const k = LK.pop(u, j, 0.5);
    ctx.save(); ctx.fillStyle = `rgba(3,6,14,${0.55 * clamp((u - j) / 0.4)})`; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.translate(W / 2, 450); ctx.scale(k, k); ctx.rotate(-0.03);
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.roundRect(-250 + 10, -260 + 14, 500, 520, 30); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-250, -260, 500, 520, 30); ctx.fill();
    ctx.fillStyle = C.red; ctx.beginPath(); ctx.roundRect(-250, -260, 500, 130, [30, 30, 0, 0]); ctx.fill();
    text('JUNE', 0, -192, { font: '400 90px Anton', ls: '6px', fill: '#fff' });
    text('21', 0, 20, { font: '400 250px Anton', fill: C.ink });
    text('LAGBHAG', 0, 190, { font: '800 30px Poppins', ls: '4px', fill: '#555' });
    for (const x of [-150, 150]) { circle(x, -260, 18, '#9E9E9E'); }
    ctx.restore();
    chip('SAAL KA SABSE LAMBA DIN!', W / 2, 800, u, j + 0.4, { bg: C.yellow, fg: C.ink, size: 54 });
  }
};

// ======================================================================= opposite seasons: north tilted to the Sun = summer, south = winter
S.flip = (u, sc, t) => {
  const c = (w, n = 0) => SE.cue('flip', w, n);
  LK.space(t, { tint: '#00897B' });
  const SX = -60, SY = 470, GX = 1000, GY = 480, R = 300;
  LK.glow(SX + 120, SY, 520, '#FF9800', 0.5);
  LK.cutDraw('sun', SX, SY, 560, {});
  // sunlight arrows
  for (let i = 0; i < 5; i++) {
    const y = 240 + i * 120;
    SE.arrow(330, y, 640, y, LK.fin(u, 0.3 + i * 0.08, 0.5), 'rgba(255,214,0,0.9)', 7);
  }
  const g = { tilt: -23.5, phase: 100 + 4 * Math.sin(u * 0.4), sun: [SX, SY], axis: 1, axisLen: 1.3, marks: { bharat: LK.fin(u, c('line2') - 0.2), australia: LK.fin(u, c('australia') - 0.2) } };
  SE.globe(GX, GY, R, g);
  // the two halves
  const up = c('upar') - 0.1, dn = c('neeche') - 0.1;
  ctx.save(); ctx.globalAlpha *= LK.fin(u, up, 0.4);
  ctx.translate(GX, GY); ctx.rotate(-23.5 * SE.D); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.setLineDash([16, 12]);
  ctx.beginPath(); ctx.moveTo(-R - 30, 0); ctx.lineTo(R + 30, 0); ctx.stroke(); ctx.restore();
  chip('UPAR WALA HISSA: SURAJ KI TARAF', 1450, 150, u, up, { bg: '#FFB300', fg: C.ink, size: 38 });
  chip('NEECHE WALA HISSA: SURAJ SE DOOR', 1450, 830, u, dn, { bg: '#9FD4FF', fg: C.ink, size: 38 });
  // place labels
  const L2 = c('line2');
  if (u > L2 - 0.2) {
    chip('JUNE', 1300, 235, u, c('june') - 0.1, { bg: C.red, fg: '#fff', size: 50, rot: 0.05 });
    const [bx, by] = SE.placeAt(GX, GY, R, g, 'bharat'), [ax, ay] = SE.placeAt(GX, GY, R, g, 'australia');
    SE.arrow(1440, 380, bx + 20, by - 4, LK.fin(u, c('bharat') - 0.1, 0.4), '#FFD23F', 6);
    chip('BHARAT: GARMI', 1590, 380, u, c('bharat'), { bg: C.yellow, fg: C.ink, size: 42 });
    SE.arrow(1440, 640, ax + 20, ay + 4, LK.fin(u, c('australia') - 0.1, 0.4), '#FF7043', 6);
    chip('AUSTRALIA: SARDI', 1610, 640, u, c('australia'), { bg: '#FF7043', fg: '#fff', size: 42 });
  }
};

// ======================================================================= Christmas in the summer sun (Adelaide), then a crowded beach (Sydney)
S.beach = (u, sc, t) => {
  const c = (w, n = 0) => SE.cue('beach', w, n), d = LK.dur(sc), sw = c('kai') - 0.3, q = ease((u - sw) / 0.6);
  LK.camera('xmasd', u, d, [[0.4, 0.45, 1.0], [0.38, 0.42, 1.12]], undefined, { filter: 'saturate(1.12) contrast(1.05)' });
  grade(0.85);
  if (q > 0) {
    ctx.save(); ctx.globalAlpha *= q;
    LK.camera('beach', u, d, [[0.5, 0.55, 1.0], [0.52, 0.55, 1.12]], undefined, { filter: 'saturate(1.15) contrast(1.05)' });
    grade(0.85); ctx.restore();
  }
  if (u > c('christmas') - 0.1) { const g = ctx.createLinearGradient(0, 0, 0, 330); g.addColorStop(0, 'rgba(3,6,14,0.7)'); g.addColorStop(1, 'rgba(3,6,14,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 330); }
  LK.slam('CHRISTMAS GARMIYON MEIN!', W / 2, 190, u, c('christmas'), { font: LK.fit('CHRISTMAS GARMIYON MEIN!', '400 Anton', 120, 1500, '2px'), fill: C.yellow, ls: '2px' });
  LK.lower('ADELAIDE, AUSTRALIA', 'CHRISTMAS KI SAJAAVAT, TEZ DHOOP MEIN', u, c('christmas') + 0.6, { col: '#FF7043', until: sw });
  LK.lower('BONDI BEACH, SYDNEY', 'GARMIYON MEIN SAMUNDAR KA MAZA', u, sw + 0.4, { col: '#4FC3F7' });
};

// ======================================================================= India's four seasons (IMD): a calendar strip
S.imd = (u, sc, t) => {
  const c = (w, n = 0) => SE.cue('imd', w, n);
  LK.space(t, { tint: '#26A69A' });
  LK.slam('BHARAT KE 4 MAUSAM', W / 2, 150, u, 0.15, { font: '400 100px Anton', fill: '#fff', ls: '3px' });
  text('INDIA METEOROLOGICAL DEPARTMENT (IMD) KE HISAAB SE', W / 2, 235, { font: '800 30px Poppins', ls: '2px', fill: C.yellow, alpha: LK.fin(u, c('imd')) });
  const M = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const X0 = 120, MW = 140, GAPX = 0, Y = 340, MH = 120;
  const groups = [
    [0, 2, 'SARDI', '#5C9DFF', c('january') - 0.1, 'snow'],
    [2, 5, 'GARMI', '#FF9800', c('march') - 0.1, 'sun'],
    [5, 9, 'MONSOON', '#26C6DA', c('june') - 0.1, 'rain'],
    [9, 12, 'MONSOON KE BAAD', '#B388FF', c('october') - 0.1, 'leaf'],
  ];
  const colOf = (i) => { for (const g of groups) if (i >= g[0] && i < g[1] && u > g[4]) return g[3]; return null; };
  for (let i = 0; i < 12; i++) {
    const a = 0.3 + i * 0.05, k = LK.pop(u, a, 0.4);
    if (k <= 0.01) continue;
    const x = X0 + i * (MW + GAPX) + MW / 2, col = colOf(i);
    ctx.save(); ctx.translate(x, Y + MH / 2); ctx.scale(k, k);
    ctx.fillStyle = col || 'rgba(255,255,255,0.12)'; ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-MW / 2 + 5, -MH / 2, MW - 10, MH, 16); ctx.fill(); ctx.stroke();
    text(M[i], 0, 4, { font: '400 50px Anton', ls: '2px', fill: col ? C.ink : '#fff' });
    ctx.restore();
  }
  for (const [a, b, name, col, at, icon] of groups) {
    if (u < at) continue;
    const k = LK.pop(u, at, 0.45), x0 = X0 + a * MW + 8, x1 = X0 + b * MW - 8, cx = (x0 + x1) / 2;
    // bracket
    ctx.save(); ctx.globalAlpha *= clamp((u - at) / 0.3); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, Y + MH + 22); ctx.lineTo(x0, Y + MH + 44); ctx.lineTo(x1, Y + MH + 44); ctx.lineTo(x1, Y + MH + 22); ctx.moveTo(cx, Y + MH + 44); ctx.lineTo(cx, Y + MH + 70); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(cx, Y + MH + 170); ctx.scale(k, k);
    circle(0, 0, 78, 'rgba(5,12,30,0.85)', col, 6);
    if (icon === 'sun') SE.sunIcon(0, 0, 34, t);
    else if (icon === 'snow') SE.snowflake(0, 0, 44, '#BFE6FF', 8);
    else if (icon === 'rain') { SE.cloud(0, -12, 0.42, { fill: '#E3ECF5' }); SE.rain(-40, 40, 18, 64, t, 1, { n: 8, lw: 4, speed: 120 }); }
    else { ctx.fillStyle = '#FFB74D'; ctx.beginPath(); ctx.ellipse(0, 0, 26, 44, 0.6, 0, TAU); ctx.fill(); ctx.strokeStyle = '#8D5524'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-26, 34); ctx.lineTo(22, -30); ctx.stroke(); }
    ctx.restore();
    const f = LK.fit(name, '400 Anton', 50, Math.max(260, x1 - x0 + 40), '2px');
    text(name, cx, Y + MH + 290, { font: f, ls: '2px', fill: col, stroke: '#000', lw: 8, alpha: clamp((u - at) / 0.3) });
  }
};

// ======================================================================= the monsoon: land heats faster, hot air rises, moist sea air flows in and rains
S.monsoon = (u, sc, t) => {
  const c = (w, n = 0) => SE.cue('monsoon', w, n);
  const L2 = c('line2') - 0.2, L3 = c('line3') - 0.2;
  const SEA = 820, GY = 700;
  SE.sky('#4FA6EA', '#CFEFFF', 0, GY + 20);
  SE.sunIcon(960, 130, 64, t);
  // sea (left) and land (right, with hills)
  const sg = ctx.createLinearGradient(0, GY - 10, 0, H); sg.addColorStop(0, '#2A9DF4'); sg.addColorStop(1, '#0A3470');
  ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= SEA; x += 12) ctx.lineTo(x, GY + 6 * Math.sin(x / 50 + t * 2)); ctx.lineTo(SEA, H); ctx.closePath(); ctx.fill();
  const heat = ease(u / 4);
  const lg = ctx.createLinearGradient(0, GY - 80, 0, H);
  lg.addColorStop(0, `rgb(${Math.round(lerp(120, 196, heat))},${Math.round(lerp(170, 140, heat))},${Math.round(lerp(80, 70, heat))})`); lg.addColorStop(1, '#5A3B22');
  ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(SEA - 30, H); ctx.lineTo(SEA - 30, GY + 10); ctx.quadraticCurveTo(SEA + 60, GY - 20, 1050, GY - 30);
  ctx.lineTo(1180, GY - 150); ctx.lineTo(1300, GY - 50); ctx.quadraticCurveTo(1600, GY - 70, W, GY - 60); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  text('SAMUNDAR', 400, GY + 150, { font: '400 60px Anton', ls: '4px', fill: '#fff', stroke: '#06244A', lw: 10 });
  text('ZAMEEN (BHARAT)', 1480, GY + 150, { font: '400 60px Anton', ls: '4px', fill: '#fff', stroke: '#3A220E', lw: 10 });
  // thermometers: the land warms faster
  const tq = clamp((u - c('zameen') + 0.3) / 2.5);
  const thA = LK.fin(u, 0.4) * (1 - clamp((u - L3 + 0.2) / 0.4));     // gone before the sea wind and the clouds come in
  if (thA > 0) {
    SE.thermo(200, GY - 50, 220, 0.25 + 0.2 * tq, '#FF7043', thA);
    SE.thermo(1760, GY - 80, 220, 0.25 + 0.65 * tq, '#FF3B3B', thA);
  }
  chip('JALDI GARAM!', 1700, 380, u, c('jaldi') - 0.1, { bg: C.red, fg: '#fff', size: 42, until: L3 - 0.2 });
  chip('DHEERE GARAM', 250, 380, u, c('jaldi') + 0.3, { bg: '#fff', fg: '#0B4C8A', size: 40, until: L3 - 0.2 });
  // hot air rising over the land
  const rq = clamp((u - L2) / 0.5);
  if (rq > 0) {
    for (let i = 0; i < 4; i++) {
      const x = 1180 + i * 150, v = ((u * 0.45 + i * 0.27) % 1);
      ctx.save(); ctx.globalAlpha *= rq * (1 - v) * 0.95; ctx.strokeStyle = '#FF8A65'; ctx.lineWidth = 9; ctx.lineCap = 'round';
      ctx.beginPath(); for (let s = 0; s <= 160; s += 8) { const yy = GY - 120 - v * 260 - s, xx = x + 14 * Math.sin(s / 25 + u * 4); s === 0 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } ctx.stroke();
      ctx.restore();
    }
    chip('GARAM HAWA UPAR UTHTI HAI', 1400, 230, u, L2 + 0.3, { bg: '#FFB300', fg: C.ink, size: 38, until: L3 + 1.0 });
  }
  // moist sea air flows in, clouds form over the land and it rains
  const wq = clamp((u - L3) / 0.6);
  if (wq > 0) {
    for (let i = 0; i < 3; i++) {
      const y = 430 + i * 80, v = ((u * 0.5 + i * 0.33) % 1), x = 120 + v * 900;
      ctx.save(); ctx.globalAlpha *= wq * Math.min(1, (1 - v) * 3); SE.arrow(x - 220, y, x, y, 1, '#E1F5FE', 9); ctx.restore();
      ctx.save(); ctx.globalAlpha *= wq * 0.9; for (let k = 0; k < 4; k++) { const dx = ((u * 160 + k * 220 + i * 90) % 900) + 60; circle(dx, y - 24 + 10 * Math.sin(u * 3 + k), 7, '#7FD3FF'); } ctx.restore();
    }
    chip('NAMI BHARI HAWA', 470, 340, u, c('nami'), { bg: '#fff', fg: '#0B4C8A', size: 42, line: '#4FC3F7' });
    const cq = clamp((u - c('baadal') + 0.3) / 0.8);
    SE.cloud(1250, 330, 1.25 * (0.6 + 0.4 * cq), { alpha: cq, fill: '#E6EDF5', shade: 'rgba(70,90,120,0.6)' });
    SE.cloud(1620, 360, 1.0 * (0.6 + 0.4 * cq), { alpha: cq, fill: '#E6EDF5', shade: 'rgba(70,90,120,0.6)' });
    SE.rain(1080, 1780, 400, GY - 40, t, clamp((u - c('baarish') + 0.2) / 0.4), { n: 60 });
    chip('MONSOON KI BAARISH!', 1450, 120, u, c('baarish'), { bg: '#26C6DA', fg: C.ink, size: 52 });
  }
};

// ======================================================================= the equator: day and night about equal all year
S.equator = (u, sc, t) => {
  const c = (w, n = 0) => SE.cue('equator', w, n);
  LK.space(t, { tint: '#43A047' });
  const GX = 470, GY = 470, R = 280;
  SE.globe(GX, GY, R, { tilt: 0, phase: 30 + u * 8, equator: LK.fin(u, c('equator') - 0.2, 0.5) });
  const bq = LK.fin(u, c('equator'), 0.5);
  if (bq > 0) {     // a glowing band round the middle
    ctx.save(); ctx.globalAlpha *= 0.3 * bq; ctx.beginPath(); ctx.arc(GX, GY, R, 0, TAU); ctx.clip();
    ctx.fillStyle = '#FFD23F'; ctx.fillRect(GX - R, GY - 60, 2 * R, 120); ctx.restore();
  }
  SE.tagL('EQUATOR', GX, GY + R + 70, u, c('equator'), '#D32F2F', 44);
  // right: an equator sign (Uganda) and a day / night bar
  if (IMG.eqsign && u > 0.3) {
    const k = LK.pop(u, 0.3, 0.45);
    ctx.save(); ctx.translate(1420, 380); ctx.scale(k, k); ctx.translate(-1420, -380);
    LK.framed('eqsign', [1040, 170, 760, 420], u - 0.3, LK.dur(sc), { cam: [[0.5, 0.45, 1.0], [0.5, 0.42, 1.1]], line: '#7CF29A', lw: 5, r: 24 });
    ctx.restore();
    chip('UGANDA MEIN EQUATOR', 1420, 170, u, 0.6, { bg: '#7CF29A', fg: C.ink, size: 30 });
  }
  const bq2 = LK.fin(u, c('din') - 0.1, 0.5);
  if (bq2 > 0) {
    ctx.save(); ctx.globalAlpha *= bq2;
    const x0 = 1040, y0 = 650, w = 760;
    ctx.fillStyle = '#FFD23F'; ctx.beginPath(); ctx.roundRect(x0, y0, w / 2, 76, [20, 0, 0, 20]); ctx.fill();
    ctx.fillStyle = '#1A237E'; ctx.beginPath(); ctx.roundRect(x0 + w / 2, y0, w / 2, 76, [0, 20, 20, 0]); ctx.fill();
    text('DIN', x0 + w / 4, y0 + 40, { font: '400 46px Anton', ls: '3px', fill: C.ink });
    text('RAAT', x0 + w * 3 / 4, y0 + 40, { font: '400 46px Anton', ls: '3px', fill: '#fff' });
    ctx.restore();
    chip('SAAL BHAR LAGBHAG BARABAR', 1420, 800, u, c('barabar') - 0.1, { bg: '#fff', fg: '#1B5E20', size: 38, until: c('line2') - 0.2 });
  }
  chip('GARMI-SARDI KA FARAK BAHUT KAM', 1420, 800, u, c('line2'), { bg: C.yellow, fg: C.ink, size: 38 });
};

// ======================================================================= the poles: months of day, months of night
S.poles = (u, sc, t) => {
  const c = (w, n = 0) => SE.cue('poles', w, n);
  const d = LK.dur(sc), L2 = c('line2') - 0.25, nq = ease((u - L2) / 0.6);
  // full-frame photos: the midnight sun, then the polar night
  if (IMG.midsun) { LK.camera('midsun', u, d, [[0.5, 0.45, 1.0], [0.52, 0.45, 1.12]], undefined, { filter: 'saturate(1.1) contrast(1.05)' }); grade(0.7); }
  if (nq > 0) {
    ctx.save(); ctx.globalAlpha *= nq;
    if (IMG.night) { LK.camera('night', u, d, [[0.5, 0.5, 1.0], [0.5, 0.5, 1.1]], undefined, { filter: 'saturate(1.1)' }); grade(0.6); }
    else {
      const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#020617'); g.addColorStop(1, '#0B1E3A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      LK.space(t, { tint: '#1A237E' });
      ctx.fillStyle = '#E8F1FF'; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, 760); ctx.quadraticCurveTo(700, 700, 1300, 760); ctx.quadraticCurveTo(1600, 790, W, 740); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  // a small globe with the poles marked (top right)
  const gx = 1660, gy = 340, r = 115;
  SE.globe(gx, gy, r, { tilt: 23.5, phase: 79, axis: 1, alpha: LK.fin(u, 0.3, 0.5) });
  const pr = 23.5 * SE.D;
  for (const s of [-1, 1]) {
    const px = gx + Math.sin(pr) * r * 0.97 * s, py = gy - Math.cos(pr) * r * 0.97 * s;
    ctx.save(); ctx.globalAlpha *= LK.fin(u, c('dhruvon'), 0.4) * (0.6 + 0.4 * Math.sin(t * 5));
    circle(px, py, 18, null, C.yellow, 6); ctx.restore();
  }
  chip('DHRUV = POLES', gx, gy + r + 70, u, c('dhruvon') + 0.1, { bg: '#fff', fg: '#0B4C8A', size: 34 });
  LK.lower('GARMIYON MEIN', 'MAHINO TAK SURAJ NAHI DOOBTA!', u, c('garmiyon'), { col: C.yellow, until: L2 });
  LK.lower('SARDIYON MEIN', 'MAHINO TAK RAAT HI RAAT!', u, L2 + 0.3, { col: '#9FD4FF' });
  // where the photos were taken (from their Commons pages)
  text('PHOTO: UTQIAGVIK, ALASKA · JULY KI RAAT', 100, 672, { font: '700 24px Poppins', align: 'left', ls: '2px', fill: '#fff', shadow: 10, alpha: LK.fin(u, c('garmiyon') + 0.4) * LK.fout(u, L2) });
  text('PHOTO: SVALBARD, NORWAY · FEBRUARY, DOPAHAR KA WAQT!', 100, 672, { font: '700 24px Poppins', align: 'left', ls: '2px', fill: '#fff', shadow: 10, alpha: LK.fin(u, L2 + 0.7) });
  if (u > c('doobta') - 0.2 && u < L2 + 0.2) {
    // a little 24-hour dial: the sun stays above the horizon
    const k = LK.pop(u, c('doobta') - 0.2, 0.4) * (1 - clamp((u - L2) / 0.3));
    ctx.save(); ctx.translate(300, 300); ctx.scale(k, k);
    circle(0, 0, 130, 'rgba(5,12,30,0.8)', '#FFD23F', 6);
    text('24 GHANTE', 0, -70, { font: '400 36px Anton', ls: '2px', fill: '#fff' });
    text('DIN!', 0, 50, { font: '400 70px Anton', ls: '2px', fill: C.yellow });
    const a = u * 1.6; SE.sunIcon(Math.cos(a) * 92, Math.sin(a) * 92 * 0.35 - 10, 18, t);
    ctx.restore();
  }
};
