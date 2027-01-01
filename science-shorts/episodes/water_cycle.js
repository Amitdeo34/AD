'use strict';
/* Long video: "Paani ka safar: baadal se nal tak" — hand-drawn scenes for engine/long.js (all other scenes are
   templates: see SCENES in episodes/water_cycle.py). S[scene](u, sc, t): u = seconds since the scene started.
   This episode swaps the starry background of the templates for a water-blue one (WC.bg below). */

const WC = (() => {
  const cue = (scene, word, which = 0) => LK.cue(scene, word, which);

  // ------------------------------------------------------------------ background: deep water blue, light rays, bubbles
  function bg(t, o = {}) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0B3D6B'); g.addColorStop(0.55, '#072A4D'); g.addColorStop(1, '#03142B');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    LK.glow(W * 0.78 + 60 * Math.sin(t * 0.05), H * 0.26, 820, o.tint || '#2EC4FF', 0.2);
    LK.glow(W * 0.15, H * 0.84 + 30 * Math.sin(t * 0.04), 700, '#1E5BFF', 0.16);
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 5; i++) {
      const x = 260 + i * 370 + 50 * Math.sin(t * 0.25 + i * 1.7);
      const gr = ctx.createLinearGradient(0, 0, 0, H * 0.85);
      gr.addColorStop(0, 'rgba(130,210,255,0.10)'); gr.addColorStop(1, 'rgba(130,210,255,0)');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(x - 50, 0); ctx.lineTo(x + 50, 0); ctx.lineTo(x + 230, H * 0.85); ctx.lineTo(x + 10, H * 0.85); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    const R = rng(o.seed || 21);
    ctx.save(); ctx.strokeStyle = '#BFEFFF'; ctx.lineWidth = 2;
    for (let i = 0; i < 26; i++) {
      const x0 = R() * W, sp = 25 + R() * 45, r = 3 + R() * 9, ph = R() * (H + 80), a = 0.12 + 0.2 * R();
      const y = H + 40 - ((t * sp + ph) % (H + 80)), x = x0 + 14 * Math.sin(t * 1.1 + i);
      ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
    }
    ctx.restore();
  }

  // ------------------------------------------------------------------ cartoon pieces (screen coordinates)
  function sky(top = '#3FA9F0', bot = '#BDE9FF', y1 = H) {
    const g = ctx.createLinearGradient(0, 0, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bot);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, y1);
  }
  function sun(x, y, r, t, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a;
    LK.glow(x, y, r * 3.2, '#FFE066', 0.55);
    ctx.translate(x, y); ctx.rotate(t * 0.25); ctx.fillStyle = '#FFC928';
    for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(r * 1.12, -r * 0.13); ctx.lineTo(r * 1.62 + 6 * Math.sin(t * 3 + i), 0); ctx.lineTo(r * 1.12, r * 0.13); ctx.closePath(); ctx.fill(); }
    ctx.rotate(-t * 0.25);
    const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
    g.addColorStop(0, '#FFF6B0'); g.addColorStop(0.6, '#FFD23F'); g.addColorStop(1, '#FFB000');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // sea from x0 to x1 with its surface at y0 (waves), down to the bottom of the frame
  function sea(x0, x1, y0, t, o = {}) {
    ctx.save();
    const g = ctx.createLinearGradient(0, y0 - 10, 0, H);
    g.addColorStop(0, o.top || '#2A9DF4'); g.addColorStop(1, o.bot || '#0A3470');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, H);
    for (let x = x0; x <= x1; x += 12) ctx.lineTo(x, y0 + 7 * Math.sin(x / 55 + t * 2) + 4 * Math.sin(x / 23 - t * 3));
    ctx.lineTo(x1, H); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let k = 0; k < 9; k++) {
      const yy = y0 + 40 + k * 26, xx = x0 + ((k * 173 + t * 40) % Math.max(1, x1 - x0 - 120));
      ctx.globalAlpha = 0.5 - k * 0.04; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.quadraticCurveTo(xx + 30, yy - 8, xx + 60, yy); ctx.stroke();
    }
    ctx.restore();
  }
  // rising, invisible-ish water vapour: a wavy dashed line moving up, with an arrow head
  function wisp(x, yb, yt, t, a = 1, ph = 0, col = '255,255,255') {
    if (a <= 0.01 || yt >= yb) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = `rgba(${col},0.85)`; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.setLineDash([24, 20]); ctx.lineDashOffset = -t * 70;
    ctx.beginPath();
    let px = x, py = yt;
    for (let y = yb; y >= yt; y -= 6) { px = x + 16 * Math.sin((y + ph) / 38); py = y; if (y === yb) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
    ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = `rgba(${col},0.9)`; ctx.beginPath(); ctx.moveTo(px, py - 22); ctx.lineTo(px - 15, py + 4); ctx.lineTo(px + 15, py + 4); ctx.closePath(); ctx.fill();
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
    ctx.fillStyle = 'rgba(255,255,255,0.6)';
    ctx.beginPath(); ctx.arc(-15, -52, 38, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function rain(x0, x1, y0, y1, t, a = 1, o = {}) {
    if (a <= 0.01) return;
    const R = rng(o.seed || 5), n = o.n || 40, sp = o.speed || 900;
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = o.col || 'rgba(120,200,255,0.95)'; ctx.lineWidth = o.lw || 5; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const x = x0 + R() * (x1 - x0), ph = R() * (y1 - y0), len = 26 + R() * 20;
      const y = y0 + ((t * sp + ph) % (y1 - y0));
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - len * 0.18, y + len); ctx.stroke();
    }
    ctx.restore();
  }
  // a water drop (tip up) centred on its round part
  function dropPath(x, y, r) {
    ctx.beginPath(); ctx.moveTo(x, y - r * 1.75);
    ctx.bezierCurveTo(x + r * 0.35, y - r * 1.15, x + r, y - r * 0.55, x + r, y);
    ctx.arc(x, y, r, 0, Math.PI, false);
    ctx.bezierCurveTo(x - r, y - r * 0.55, x - r * 0.35, y - r * 1.15, x, y - r * 1.75);
    ctx.closePath();
  }
  function drop(x, y, r, fill, o = {}) {
    ctx.save(); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    dropPath(x, y, r); ctx.fillStyle = fill; ctx.fill();
    if (o.line) { ctx.strokeStyle = o.line; ctx.lineWidth = o.lw || 3; ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(x - r * 0.38, y - r * 0.2, r * 0.18, r * 0.32, 0.4, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // mountains (snow caps) and the green land in front of them, from x0 to the right edge
  const PEAKS = [[1290, 330, 300], [1610, 245, 330], [1900, 360, 260]];
  function mountains(t, o = {}) {
    for (const [px, py, hw] of PEAKS) {
      const base = o.base || 660;
      const g = ctx.createLinearGradient(0, py, 0, base); g.addColorStop(0, '#8FA2BF'); g.addColorStop(1, '#55657F');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(px - hw * 1.25, base); ctx.lineTo(px, py); ctx.lineTo(px + hw * 1.25, base); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(30,40,60,0.18)'; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + hw * 1.25, base); ctx.lineTo(px + hw * 0.2, base); ctx.closePath(); ctx.fill();
      const k = 0.3, sx = hw * 1.25 * k, sy = py + (base - py) * k;
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(px - sx, sy); ctx.lineTo(px, py); ctx.lineTo(px + sx, sy);
      ctx.lineTo(px + sx * 0.5, sy - 14); ctx.lineTo(px + sx * 0.1, sy + 8); ctx.lineTo(px - sx * 0.35, sy - 12); ctx.closePath(); ctx.fill();
    }
  }
  function land(x0, t) {
    const g = ctx.createLinearGradient(0, 600, 0, H); g.addColorStop(0, '#5BBF4E'); g.addColorStop(1, '#245E2A');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, H); ctx.lineTo(x0, 735);
    ctx.bezierCurveTo(x0 + 200, 700, x0 + 420, 640, 1150, 640); ctx.bezierCurveTo(1400, 640, 1600, 600, W, 590);
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  }
  // the river: from the mountains down to the sea; q 0..1 draws it in, flow dashes move along it
  function river(t, q = 1, glowA = 0) {
    if (q <= 0.01) return;
    const pts = [[1560, 600], [1380, 640], [1250, 680], [1080, 690], [960, 730], [820, 760], [700, 750]];
    ctx.save();
    const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my); } ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); };
    const L = 1100;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.setLineDash([L * q, L]);
    if (glowA > 0) { ctx.strokeStyle = `rgba(255,240,120,${0.6 * glowA})`; ctx.lineWidth = 52; path(); ctx.stroke(); }
    ctx.strokeStyle = '#2B8FE0'; ctx.lineWidth = 30; path(); ctx.stroke();
    ctx.strokeStyle = '#7FD0FF'; ctx.lineWidth = 6; ctx.setLineDash([22, 26]); ctx.lineDashOffset = -t * 90;
    if (q > 0.98) { path(); ctx.stroke(); }
    ctx.restore();
  }
  // a round arrow (the cycle)
  function loopArrow(x, y, r, t, a, col = '#FFD23F') {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(t * 1.2);
    ctx.strokeStyle = col; ctx.lineWidth = r * 0.18; ctx.lineCap = 'round';
    for (let k = 0; k < 2; k++) {
      const a0 = k * Math.PI + 0.35, a1 = a0 + Math.PI - 0.7;
      ctx.beginPath(); ctx.arc(0, 0, r, a0, a1); ctx.stroke();
      const hx = Math.cos(a1) * r, hy = Math.sin(a1) * r, tx = -Math.sin(a1), ty = Math.cos(a1);
      ctx.fillStyle = col; ctx.beginPath();
      ctx.moveTo(hx + tx * r * 0.32, hy + ty * r * 0.32);
      ctx.lineTo(hx - Math.cos(a1) * r * 0.25, hy - Math.sin(a1) * r * 0.25);
      ctx.lineTo(hx + Math.cos(a1) * r * 0.25, hy + Math.sin(a1) * r * 0.25);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  // a simple right arrow between two points
  function arrow(x0, y0, x1, y1, q, col = '#FFFFFF', lw = 8) {
    if (q <= 0.01) return;
    const x = lerp(x0, x1, q), y = lerp(y0, y1, q), an = Math.atan2(y1 - y0, x1 - x0);
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - Math.cos(an) * lw * 1.5, y - Math.sin(an) * lw * 1.5); ctx.stroke();
    ctx.translate(x, y); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-lw * 3, -lw * 2); ctx.lineTo(-lw * 3, lw * 2); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // a small white label with a coloured dot (for diagrams): pops in at a
  function tagL(str, x, y, u, a, col = '#0B5FA5', size = 38, o = {}) { chip(str, x, y, u, a, Object.assign({ bg: '#FFFFFF', fg: col, size, line: col }, o)); }

  return { cue, bg, sky, sun, sea, wisp, cloud, rain, dropPath, drop, mountains, land, river, loopArrow, arrow, tagL };
})();

// the templates' starry background becomes the water one in this episode (templates call LK.space / LK.bgFor)
LK.space = (t, o = {}) => WC.bg(t, o);
LK.bgFor = (p, u, d, t, key) => {
  const k = p.bg_photo || (p.bg === 'stars' ? null : key);
  if (k && IMG[k]) LK.backdrop(k, u, d, { filter: p.bg_filter });
  else WC.bg(t, { tint: p.tint });
};

// ======================================================================= the whole water cycle (intro)
// sun, sea, rising vapour, cloud, rain on the mountains, river back to the sea; each part comes in as it is named
function wcWorld(u, t, at, o = {}) {
  WC.sky('#3DA4EE', '#CDEEFF', 760);
  const k = (a, d = 0.6) => (a === undefined ? 1 : ease((u - a) / d));
  WC.sun(250, 250, 78 * (0.85 + 0.15 * k(at.sun, 0.5)), t, k(at.sun, 0.4));
  WC.mountains(t);
  // cloud drifting a little over the mountains
  const cq = k(at.cloud, 0.8), cx = 1130 + 20 * Math.sin(t * 0.3), cy = 225;
  const rq = k(at.rain, 0.5);
  WC.cloud(cx, cy, 1.55 * (0.6 + 0.4 * cq), { alpha: cq, fill: rq > 0 ? `rgb(${lerp(255, 214, rq)},${lerp(255, 224, rq)},${lerp(255, 236, rq)})` : '#FFFFFF' });
  WC.rain(cx - 150, cx + 160, cy + 80, 600, t, rq, { n: 34 });
  WC.land(880, t);
  WC.river(t, k(at.river, 1.4), o.riverGlow || 0);
  WC.sea(0, 900, 700, t);
  // vapour rising from the sea towards the cloud
  const vq = k(at.vap, 0.9);
  if (vq > 0) [[230, 0], [400, 60], [570, 130], [740, 20]].forEach(([x, ph], i) => WC.wisp(x, 690, lerp(690, 330 + i * 18, vq), t + i * 0.3, vq * 0.95, ph));
  // the vapour drifts over to the cloud
  if (at.cloud === undefined || u > at.cloud) WC.arrow(800, 300, 960, 245, k(at.cloud, 0.6), 'rgba(255,255,255,0.9)', 7);
}

S.cycle = (u, sc, t) => {
  const c = (w, n = 0) => WC.cue('cycle', w, n);
  const at = { sun: c('suraj') - 0.1, vap: c('bhaap') - 0.1, cloud: c('baadal') - 0.1, rain: c('baarish') - 0.1, river: c('nadiyaan') - 0.1 };
  wcWorld(u, t, at, { riverGlow: clamp((u - c('samundar')) / 0.4) * (1 - clamp((u - c('samundar') - 1.6) / 0.5)) });
  WC.tagL('SURAJ', 430, 175, u, at.sun + 0.1, '#E08A00');
  WC.tagL('BHAAP', 520, 320, u, at.vap + 0.3, '#0B6FB8');
  WC.tagL('BAADAL', 1130, 110, u, at.cloud + 0.2, '#5A6B85');
  WC.tagL('BAARISH', 1400, 450, u, at.rain + 0.2, '#0B6FB8');
  WC.tagL('NADI', 1150, 790, u, at.river + 0.3, '#0B6FB8');
  WC.tagL('SAMUNDAR', 330, 800, u, c('samundar'), '#0B4C8A');
  // "jal chakra": a big round arrow in the middle
  const j = c('jal') - 0.1, jq = clamp((u - j) / 0.4);
  if (jq > 0) {
    ctx.save(); ctx.fillStyle = `rgba(4,20,45,${0.35 * jq})`; ctx.fillRect(0, 0, W, H); ctx.restore();
    WC.loopArrow(W / 2, 430, 150 * LK.pop(u, j, 0.5), t, jq);
    chip('JAL CHAKRA', W / 2, 430, u, j + 0.15, { bg: C.yellow, fg: C.ink, size: 64 });
    chip('WATER CYCLE', W / 2, 640, u, c('water'), { bg: '#FFFFFF', fg: '#0B4C8A', size: 44 });
  }
};

// the cycle once more, all parts at once, with the loop going round
S.back = (u, sc, t) => {
  const c = (w, n = 0) => WC.cue('back', w, n);
  const sm = c('samundar'), su = c('suraj');
  wcWorld(u, t, {}, { riverGlow: clamp((u - sm + 0.6) / 0.4) * (1 - clamp((u - su) / 0.5)) });
  if (u > su) LK.glow(250, 250, 300, '#FFE066', 0.5 * Math.exp(-(u - su) * 1.2));
  WC.tagL('NADI SE SAMUNDAR', 1150, 790, u, sm - 0.4, '#0B6FB8');
  WC.tagL('SURAJ PHIR UDAATA HAI', 560, 320, u, su, '#E08A00');
  const sf = c('safar'), q = clamp((u - sf + 0.2) / 0.4);
  if (q > 0) {
    ctx.save(); ctx.fillStyle = `rgba(4,20,45,${0.3 * q})`; ctx.fillRect(0, 0, W, H); ctx.restore();
    WC.loopArrow(W / 2, 450, 150 * LK.pop(u, sf - 0.2, 0.5), t, q);
    chip('SAFAR PHIR SHURU!', W / 2, 450, u, sf, { bg: C.yellow, fg: C.ink, size: 62 });
  }
};

// ======================================================================= 100 drops: 97 salty, less than 3 fresh, most of it ice
S.fresh = (u, sc, t) => {
  WC.bg(t, { tint: '#2EC4FF' });
  const c = (w, n = 0) => WC.cue('fresh', w, n);
  const sau = c('sau'), meetha = c('meetha'), barf = c('barf');
  const X0 = 170, Y0 = 210, step = 64;
  text('PRITHVI KA SAARA PAANI = 100 BOONDEIN', 490, 140, { font: '800 34px Poppins', ls: '1px', fill: '#fff', alpha: LK.fin(u, 0.2), shadow: 10 });
  for (let i = 0; i < 100; i++) {
    const r = Math.floor(i / 10), cc = i % 10, x = X0 + cc * step + step / 2, y = Y0 + r * step + step / 2 + 10;
    const a = Math.min(sau - 0.6, 0.3) + i * 0.012, k = LK.pop(u, a, 0.35);
    if (k <= 0.01) continue;
    const fresh = i >= 97, q = clamp((u - meetha) / 0.5);
    let col = fresh ? '#8FE3FF' : `rgb(${Math.round(lerp(143, 22, q))},${Math.round(lerp(227, 92, q))},${Math.round(lerp(255, 170, q))})`;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    if (i === 99) {   // only half of the last drop: "less than 3"
      ctx.save(); WC.dropPath(0, 0, 19); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 3; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(-30, -10 + 0, 60, 40); ctx.clip(); WC.drop(0, 0, 19, col); ctx.restore();
    } else WC.drop(0, 0, 19, col);
    // ice: the first fresh drop and part of the second turn white
    const iq = clamp((u - barf) / 0.6);
    if (fresh && iq > 0 && i <= 98) {
      ctx.save(); WC.dropPath(0, 0, 19); ctx.clip();
      const top = i === 97 ? -40 : 0;
      ctx.fillStyle = `rgba(245,252,255,${0.95 * iq})`; ctx.fillRect(-30, top, 60, 60); ctx.restore();
    }
    ctx.restore();
    if (fresh && u > meetha) LK.glow(x, y, 60, '#8FE3FF', 0.35 * clamp((u - meetha) / 0.5));
  }
  // right side: what it means
  const q1 = clamp((u - meetha + 0.3) / 0.4), tx = 1010;
  if (q1 > 0) {
    ctx.save(); ctx.globalAlpha *= q1;
    LK.panel(tx, 230, 800, 150, 1, { r: 22 });
    WC.drop(tx + 70, 315, 28, 'rgb(22,92,170)');
    text('97 BOONDEIN', tx + 130, 285, { font: '400 64px Anton', align: 'left', ls: '2px', fill: '#fff' });
    text('KHAARA SAMUNDARI PAANI', tx + 132, 345, { font: '800 32px Poppins', align: 'left', ls: '1px', fill: '#9FD4FF' });
    ctx.restore();
  }
  const t2 = c('teen'), q2 = clamp((u - t2 + 0.1) / 0.4);
  if (q2 > 0) {
    ctx.save(); ctx.globalAlpha *= q2; ctx.translate((1 - q2) * 60, 0);
    LK.panel(tx, 410, 800, 150, 1, { r: 22, line: '#8FE3FF', lw: 4 });
    WC.drop(tx + 70, 495, 28, '#8FE3FF');
    text('3 SE BHI KAM', tx + 130, 465, { font: '400 64px Anton', align: 'left', ls: '2px', fill: C.yellow });
    text('MEETHA PAANI (FRESH WATER)', tx + 132, 525, { font: '800 32px Poppins', align: 'left', ls: '1px', fill: '#fff' });
    ctx.restore();
  }
  const q3 = clamp((u - barf + 0.1) / 0.4);
  if (q3 > 0) {
    ctx.save(); ctx.globalAlpha *= q3; ctx.translate((1 - q3) * 60, 0);
    LK.panel(tx, 590, 800, 150, 1, { r: 22, line: '#FFFFFF', lw: 4 });
    // a snowflake
    ctx.save(); ctx.translate(tx + 70, 665); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let k = 0; k < 6; k++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -34); ctx.moveTo(0, -20); ctx.lineTo(-10, -30); ctx.moveTo(0, -20); ctx.lineTo(10, -30); ctx.stroke(); }
    ctx.restore();
    text('ZYAADATAR BARF MEIN', tx + 130, 645, { font: '400 58px Anton', align: 'left', ls: '2px', fill: '#fff' });
    text('GLACIER AUR BARF KI CHAADAR', tx + 132, 703, { font: '800 30px Poppins', align: 'left', ls: '1px', fill: '#CFEFFF' });
    ctx.restore();
  }
};

// ======================================================================= evaporation: the sun lifts water off the sea as vapour
S.evap = (u, sc, t) => {
  const c = (w, n = 0) => WC.cue('evap', w, n);
  WC.sky('#46AEF2', '#D6F2FF', 700);
  WC.sun(300, 260, 110, t, 1);
  // heat waves from the sun
  const gq = clamp((u - c('garmi')) / 0.5);
  if (gq > 0) {
    ctx.save(); ctx.globalAlpha *= gq * 0.8; ctx.strokeStyle = '#FFB300'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    for (let k = 0; k < 3; k++) {
      const v = ((u * 0.6 + k / 3) % 1), x = 460 + v * 380, y = 360 + v * 220;
      ctx.globalAlpha = gq * 0.8 * (1 - v);
      ctx.beginPath(); for (let s = -60; s <= 60; s += 6) { const px = x + s * 0.5, py = y - s * 0.6 + 8 * Math.sin(s / 10 + u * 6); s === -60 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); } ctx.stroke();
    }
    ctx.restore();
  }
  WC.sea(0, W, 650, t, { top: '#2A9DF4', bot: '#08306A' });
  const b = c('bhaap') - 0.2, vq = clamp((u - b) / 1.2);
  for (let i = 0; i < 7; i++) {
    const x = 640 + i * 175, top = lerp(640, 170 + (i % 3) * 40, vq);
    WC.wisp(x, 640, top, t + i * 0.4, vq * 0.9, i * 37);
  }
  chip('SAMUNDAR', 420, 760, u, c('samundar'), { bg: '#FFFFFF', fg: '#0B4C8A', size: 36 });
  chip('NADI', 720, 760, u, c('nadiyon'), { bg: '#FFFFFF', fg: '#0B4C8A', size: 36 });
  chip('JHEEL', 960, 760, u, c('jheelon'), { bg: '#FFFFFF', fg: '#0B4C8A', size: 36 });
  chip('SURAJ KI GARMI', 300, 440, u, c('garmi'), { bg: '#FFB300', fg: C.ink, size: 40 });
  // the name and "you can't see it"
  const v = c('vapour'), g = c('gas');
  if (u > v - 0.1) {
    const k = LK.pop(u, v - 0.1, 0.45);
    ctx.save(); ctx.translate(1430, 230); ctx.scale(k, k);
    LK.panel(-330, -80, 660, 160, 1, { r: 26, fill: 'rgba(5,25,55,0.82)', line: '#9FE3FF', lw: 4 });
    text('BHAAP = WATER VAPOUR', 0, -18, { font: '400 58px Anton', ls: '2px', fill: '#fff' });
    text(u > g ? 'EK GAS · HAMEIN DIKHTI NAHI!' : 'PAANI KA GAS ROOP', 0, 44, { font: '800 30px Poppins', ls: '1px', fill: C.yellow });
    ctx.restore();
  }
};

// ======================================================================= condensation: vapour rises, cools, droplets gather into a cloud
const COND = (() => {
  const R = rng(404), P = [];
  for (let i = 0; i < 150; i++) {
    const pf = PUFF_TARGET(R);
    P.push({ x: 420 + R() * 1300, ph: R() * 700, sp: 60 + R() * 50, w: R() * TAU, tx: pf[0], ty: pf[1], r: 5 + R() * 4 });
  }
  function PUFF_TARGET(R) {
    const pf = [[-1.05, 0.22, 0.5], [-0.55, -0.12, 0.66], [0.05, -0.34, 0.8], [0.62, -0.08, 0.66], [1.08, 0.24, 0.48], [-0.2, 0.26, 0.62], [0.45, 0.28, 0.6]];
    const p = pf[Math.floor(R() * pf.length)], a = R() * TAU, d = Math.sqrt(R()) * p[2] * 0.85;
    return [1130 + (p[0] + Math.cos(a) * d) * 220, 300 + (p[1] + Math.sin(a) * d) * 220];
  }
  return P;
})();
S.cond = (u, sc, t) => {
  const c = (w, n = 0) => WC.cue('cond', w, n);
  // warm air low, cold air high
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1C4E8F'); g.addColorStop(0.45, '#3C8FD6'); g.addColorStop(0.8, '#F2C27A'); g.addColorStop(1, '#E59A4A');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // thermometer on the left
  const tq = LK.fin(u, 0.3, 0.5);
  ctx.save(); ctx.globalAlpha *= tq;
  ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.roundRect(150, 170, 54, 580, 27); ctx.fill();
  circle(177, 780, 52, 'rgba(255,255,255,0.9)');
  const tg = ctx.createLinearGradient(0, 190, 0, 760); tg.addColorStop(0, '#2F7BFF'); tg.addColorStop(1, '#FF4B3B');
  ctx.fillStyle = tg; ctx.beginPath(); ctx.roundRect(163, 190, 28, 570, 14); ctx.fill(); circle(177, 780, 38, '#FF4B3B');
  ctx.restore();
  text('UPAR: THANDI HAWA', 240, 200, { font: '800 34px Poppins', align: 'left', fill: '#fff', ls: '1px', alpha: tq, shadow: 10 });
  text('NEECHE: GARAM', 240, 760, { font: '800 34px Poppins', align: 'left', fill: '#fff', ls: '1px', alpha: tq, shadow: 10 });
  const th = c('thand') - 0.2, ba = c('milkar') - 0.3;
  // the particles: faint vapour rising; above the cold line they become blue droplets; then gather into the cloud
  const gq = clamp((u - ba) / 1.6), cq = ease(gq);
  for (const p of COND) {
    const yy = 880 - ((u * p.sp + p.ph) % 760), xx = p.x + 18 * Math.sin(u * 1.3 + p.w);
    const cold = u > th && yy < 560 ? clamp((u - th) / 0.6) * clamp((560 - yy) / 120) : 0;
    const x = lerp(xx, p.tx, cq), y = lerp(yy, p.ty, cq);
    if (cold > 0.05 || cq > 0) {
      const k = Math.max(cold, cq);
      ctx.save(); ctx.globalAlpha *= 0.55 + 0.45 * k; circle(x, y, lerp(3, p.r, k), `rgb(${lerp(255, 120, k)},${lerp(255, 200, k)},255)`); ctx.restore();
    } else {
      ctx.save(); ctx.globalAlpha *= 0.45; circle(x, y, 3, '#FFFFFF'); ctx.restore();
    }
  }
  WC.cloud(1130, 300, 2.2, { alpha: 0.95 * ease((u - ba - 0.6) / 1.2) });
  chip('BHAAP UPAR JAATI HAI', 1080, 820, u, 0.4, { bg: '#FFFFFF', fg: '#0B4C8A', size: 40, until: th - 0.3 });
  chip('THAND SE NANHI BOONDEIN', 1080, 720, u, c('nanhi'), { bg: '#FFFFFF', fg: '#0B4C8A', size: 44, until: ba });
  chip('BOONDEIN MILKAR = BAADAL!', 1130, 620, u, c('baadal') - 0.2, { bg: C.yellow, fg: C.ink, size: 56 });
};

// ======================================================================= a cold glass "sweats": vapour from the air turns to drops on it
const GLASS_DROPS = (() => { const R = rng(77), out = []; for (let i = 0; i < 90; i++) out.push({ fx: R(), fy: 0.08 + R() * 0.9, r: 4 + R() * 7, d: R() * 2.4, run: R() < 0.18 }); return out; })();
S.glass = (u, sc, t) => {
  const c = (w, n = 0) => WC.cue('glass', w, n);
  WC.bg(t, { tint: '#7FDBFF', seed: 9 });
  // a table
  ctx.fillStyle = '#6B4A2E'; ctx.fillRect(0, 800, W, 280); ctx.fillStyle = '#8A6240'; ctx.fillRect(0, 800, W, 18);
  const gx = 700, top = 250, bot = 790, tw = 170, bw = 130;      // glass centre x, top/bottom y, half widths
  const k = easeOut(u / 0.7);
  ctx.save(); ctx.translate(0, (1 - k) * 200); ctx.globalAlpha *= clamp(u / 0.4);
  // water and ice
  const wl = top + 70;
  const wx = (y) => lerp(tw, bw, (y - top) / (bot - top)) - 10;
  const wg = ctx.createLinearGradient(0, wl, 0, bot); wg.addColorStop(0, 'rgba(140,220,255,0.75)'); wg.addColorStop(1, 'rgba(40,140,230,0.85)');
  ctx.fillStyle = wg; ctx.beginPath(); ctx.moveTo(gx - wx(wl), wl); ctx.lineTo(gx + wx(wl), wl); ctx.lineTo(gx + wx(bot - 12), bot - 12); ctx.lineTo(gx - wx(bot - 12), bot - 12); ctx.closePath(); ctx.fill();
  for (const [ix, iy, s, r] of [[-60, wl + 10, 62, 0.2], [40, wl + 25, 56, -0.3], [-10, wl + 95, 54, 0.5]]) {
    ctx.save(); ctx.translate(gx + ix, iy + 4 * Math.sin(u * 1.5 + ix)); ctx.rotate(r);
    ctx.fillStyle = 'rgba(235,250,255,0.75)'; ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-s / 2, -s / 2, s, s, 10); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  // glass outline
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 7; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(gx - tw, top); ctx.lineTo(gx - bw, bot); ctx.lineTo(gx + bw, bot); ctx.lineTo(gx + tw, top); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(gx, top, tw, 16, 0, 0, TAU); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.moveTo(gx - tw + 30, top + 20); ctx.lineTo(gx - bw + 26, bot - 30); ctx.lineTo(gx - bw + 52, bot - 30); ctx.lineTo(gx - tw + 62, top + 20); ctx.closePath(); ctx.fill();
  // condensation drops on the outside
  const bd = c('boondein') - 0.3;
  for (const d of GLASS_DROPS) {
    const a = bd + d.d;
    if (u < a) continue;
    const y0 = top + d.fy * (bot - top), half = lerp(tw, bw, d.fy), x = gx + (d.fx * 2 - 1) * half * 0.92;
    const y = d.run ? Math.min(bot - 10, y0 + Math.max(0, u - a - 1) * 25) : y0;
    const s = LK.pop(u, a, 0.3) * d.r;
    WC.drop(x, y, s * 0.8, 'rgba(200,240,255,0.85)', { line: 'rgba(255,255,255,0.9)', lw: 1.5 });
  }
  ctx.restore();
  // air with vapour drifting towards the glass
  const ha = c('hawa') - 0.2, hq = clamp((u - ha) / 0.5);
  if (hq > 0) for (let i = 0; i < 4; i++) {
    const y = 330 + i * 110, v = ((u * 0.5 + i * 0.27) % 1);
    ctx.save(); ctx.globalAlpha *= hq * (1 - v) * 0.9; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.setLineDash([16, 14]); ctx.lineDashOffset = u * 60;
    ctx.beginPath(); for (let s = 0; s <= 260; s += 8) { const px = 1180 - v * 260 - s, py = y + 10 * Math.sin(s / 30 + u * 3); s === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); } ctx.stroke(); ctx.restore();
  }
  chip('THANDA GLASS', gx, 170, u, c('glass') - 0.1, { bg: '#FFFFFF', fg: '#0B4C8A', size: 44 });
  if (u > bd + 0.3) {
    const q = LK.fin(u, bd + 0.3, 0.4);
    text('BAHAR BOONDEIN!', gx + 330, 560, { font: '400 64px Anton', align: 'left', fill: C.yellow, stroke: '#000', lw: 10, ls: '2px', alpha: q });
    WC.arrow(gx + 320, 560, gx + tw - 10, 560, q, C.yellow, 7);
  }
  chip('HAWA KI BHAAP', 1480, 330, u, ha, { bg: '#FFFFFF', fg: '#0B4C8A', size: 44 });
  chip('THANDI HOKAR = PAANI!', 1480, 450, u, c('thandi'), { bg: C.yellow, fg: C.ink, size: 46 });
};

// ======================================================================= rain: tiny droplets merge, grow heavy, and fall
S.rain = (u, sc, t) => {
  const c = (w, n = 0) => WC.cue('rain', w, n);
  WC.sky('#5C7FA6', '#A9C3DC', H);
  // a hill and a puddle below
  ctx.fillStyle = '#3E8F45'; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, 800); ctx.quadraticCurveTo(700, 720, W, 790); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  const bh = c('bhaari', 1) - 0.1, fq = clamp((u - bh) / 0.4);
  // falling rain (big drops) after "bhaari" in the second line
  if (fq > 0) {
    const R = rng(12);
    for (let i = 0; i < 46; i++) {
      const x = 320 + R() * 780, ph = R(), y = 420 + ((u * 520 + ph * 420) % 420);
      WC.drop(x, y, 9 + R() * 4, '#5CC2FF', { alpha: fq });
    }
    // splashes on the hill
    ctx.save(); ctx.strokeStyle = 'rgba(220,245,255,0.8)'; ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) { const v = (u * 1.4 + i / 6) % 1, x = 380 + i * 130; ctx.globalAlpha = fq * (1 - v); ctx.beginPath(); ctx.ellipse(x, 800, 10 + v * 50, 4 + v * 12, 0, 0, TAU); ctx.stroke(); }
    ctx.restore();
  }
  WC.cloud(700, 270, 2.6, { fill: '#E9EEF5', shade: 'rgba(70,90,120,0.6)' });
  // magnifier: droplets merging inside the cloud
  const mx = 1460, my = 420, mr = 230, mq = LK.pop(u, 0.4, 0.5);
  ctx.save(); ctx.translate(mx, my); ctx.scale(mq, mq);
  ctx.fillStyle = 'rgba(235,242,250,0.97)'; ctx.beginPath(); ctx.arc(0, 0, mr, 0, TAU); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, mr - 6, 0, TAU); ctx.clip();
  const cyc = 2.6, ph = ((u - 0.6) % cyc + cyc) % cyc / cyc;      // a merge every 2.6 s
  const R2 = rng(3);
  for (let i = 0; i < 18; i++) {
    const a = R2() * TAU, d = 60 + R2() * 130, x0 = Math.cos(a) * d, y0 = Math.sin(a) * d * 0.8;
    WC.drop(x0 + 6 * Math.sin(u * 2 + i), y0, 9, '#7CC8FF');
  }
  // six small drops come together into one big one
  for (let i = 0; i < 6; i++) {
    const a = i * TAU / 6 + 0.3, k = ease(ph / 0.55), d = lerp(85, 0, k);
    if (ph < 0.6) WC.drop(Math.cos(a) * d, Math.sin(a) * d * 0.8 + 10, 12, '#4FB3FF');
  }
  if (ph >= 0.5) { const g = LK.pop(ph * cyc, 0.5 * cyc, 0.25); WC.drop(0, 10 + Math.max(0, ph - 0.75) * 300, 30 * g, '#2E9BFF'); }
  ctx.restore();
  ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, 0, mr, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#2B3A55'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, mr + 8, 0, TAU); ctx.stroke();
  ctx.restore();
  // the lens handle pointing back to the cloud
  ctx.save(); ctx.globalAlpha *= mq; ctx.strokeStyle = '#2B3A55'; ctx.lineWidth = 26; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(mx - mr * 0.75, my + mr * 0.7); ctx.lineTo(mx - mr * 1.15, my + mr * 1.05); ctx.stroke(); ctx.restore();
  chip('BAADAL KE ANDAR', mx, my - mr - 40, u, 0.6, { bg: '#FFFFFF', fg: '#0B4C8A', size: 38 });
  chip('BOONDEIN MILKAR BADI!', mx, my + mr + 70, u, c('milkar'), { bg: C.yellow, fg: C.ink, size: 46, until: bh - 0.3 });
  chip('BHAARI BOONDEIN = BAARISH!', mx - 40, my + mr + 70, u, bh, { bg: '#2EE6C5', fg: C.ink, size: 50 });
};

// ======================================================================= groundwater: water soaks in and fills the gaps between grains
const PEBBLES = (() => { const R = rng(88), out = []; for (let y = 360; y < 900; y += 34) for (let x = -20; x < W + 40; x += 40) out.push([x + (R() - 0.5) * 18 + ((y / 34) % 2) * 20, y + (R() - 0.5) * 12, 13 + R() * 9, R()]); return out; })();
S.ground = (u, sc, t) => {
  const c = (w, n = 0) => WC.cue('ground', w, n);
  WC.sky('#57B4F0', '#CDEEFF', 320);
  const rq = 1 - clamp((u - 2.5) / 0.8);
  WC.cloud(520, 110, 1.0, { fill: '#E6EDF5', alpha: Math.max(0.35, rq) });
  WC.cloud(1450, 120, 0.9, { fill: '#E6EDF5', alpha: Math.max(0.35, rq) });
  WC.rain(300, 1700, 150, 320, t, rq, { n: 60, speed: 700 });
  // soil
  const sg = ctx.createLinearGradient(0, 320, 0, H); sg.addColorStop(0, '#8A5A33'); sg.addColorStop(1, '#4E311B');
  ctx.fillStyle = sg; ctx.fillRect(0, 320, W, H - 320);
  // groundwater: rises in the gaps after "jama"
  const jm = c('jama') - 0.4, wq = ease((u - jm) / 2.2), wt = lerp(905, 560, wq);
  const wgr = ctx.createLinearGradient(0, wt, 0, H); wgr.addColorStop(0, '#3DB5FF'); wgr.addColorStop(1, '#0E5BB5');
  ctx.fillStyle = wgr; ctx.fillRect(0, wt, W, H - wt);
  ctx.strokeStyle = 'rgba(200,240,255,0.9)'; ctx.lineWidth = 4; ctx.setLineDash([18, 12]); ctx.lineDashOffset = -u * 30;
  if (wq > 0.02) { ctx.beginPath(); ctx.moveTo(0, wt); ctx.lineTo(W, wt); ctx.stroke(); }
  ctx.setLineDash([]);
  // the grains (gaps show soil above the water and water below)
  for (const [x, y, r, s] of PEBBLES) {
    const col = s < 0.33 ? '#B08B66' : s < 0.66 ? '#9C7A58' : '#C2A07A';
    circle(x, y, r, col); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.4, 0, TAU); ctx.fill();
  }
  // grass on top
  ctx.fillStyle = '#4CAF50'; ctx.fillRect(0, 305, W, 30);
  ctx.strokeStyle = '#3E9A44'; ctx.lineWidth = 4;
  for (let x = 0; x < W; x += 14) { ctx.beginPath(); ctx.moveTo(x, 310); ctx.lineTo(x + 4, 292 - (x % 3) * 4); ctx.stroke(); }
  // drops soaking down through the soil
  const sq = clamp(u / 0.6) * (1 - clamp((u - jm - 3) / 1));
  if (sq > 0) {
    const R = rng(51);
    for (let i = 0; i < 40; i++) {
      const x = R() * W, ph = R(), y = 340 + ((u * 120 + ph * 500) % Math.max(60, wt - 340));
      WC.drop(x, y, 8, '#5CC8FF', { alpha: sq });
    }
  }
  // a hand pump on the surface with its pipe down into the water
  ctx.save(); ctx.globalAlpha *= LK.fin(u, 0.5, 0.5);
  ctx.fillStyle = '#4A6A88'; ctx.fillRect(1652, 330, 16, 600);
  ctx.fillStyle = '#2F6EB5'; ctx.beginPath(); ctx.roundRect(1630, 190, 60, 130, 10); ctx.fill();
  ctx.fillRect(1690, 230, 60, 16); ctx.save(); ctx.translate(1660, 200); ctx.rotate(-0.35 + 0.1 * Math.sin(u * 2)); ctx.fillRect(-150, -8, 150, 16); ctx.restore();
  ctx.restore();
  text('MITTI', 200, 420, { font: '400 54px Anton', fill: '#FFE7C7', stroke: '#2A1708', lw: 10, ls: '3px', alpha: LK.fin(u, c('mitti')) });
  if (wq > 0.3) {
    const bj = c('bhoojal'), k = LK.pop(u, bj, 0.45);
    if (u > bj) { ctx.save(); ctx.translate(540, 700); ctx.scale(k, k); chip('BHOOJAL = GROUNDWATER', 0, 0, u, bj, { bg: '#FFFFFF', fg: '#0B4C8A', size: 52 }); ctx.restore(); }
  }
  // sponge magnifier on the second line
  const sp = c('spanj'), zq = LK.pop(u, sp - 0.1, 0.5);
  if (u > sp - 0.1) {
    const zx = 1170, zy = 620, zr = 210;
    ctx.save(); ctx.translate(zx, zy); ctx.scale(zq, zq);
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, zr, 0, TAU); ctx.clip();
    ctx.fillStyle = '#2A9DF4'; ctx.fillRect(-zr, -zr, 2 * zr, 2 * zr);
    const R = rng(9);
    for (let y = -zr; y < zr + 60; y += 70) for (let x = -zr; x < zr + 60; x += 76) {
      const xx = x + ((y / 70) % 2) * 38 + (R() - 0.5) * 16, yy = y + (R() - 0.5) * 14, r = 30 + R() * 10;
      circle(xx, yy, r, R() < 0.5 ? '#B08B66' : '#C2A07A');
    }
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    for (let i = 0; i < 10; i++) { const a = R() * TAU, d = R() * zr; circle(Math.cos(a) * d, Math.sin(a) * d - ((u * 20) % 30), 4, 'rgba(255,255,255,0.6)'); }
    ctx.restore();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, zr, 0, TAU); ctx.stroke();
    ctx.restore();
    chip('SPANJ KI TARAH: CHHEDON MEIN PAANI', zx, zy - zr - 40, u, sp + 0.2, { bg: C.yellow, fg: C.ink, size: 40 });
  }
};

// ======================================================================= from the dam to our tap
S.pipes = (u, sc, t) => {
  const c = (w, n = 0) => WC.cue('pipes', w, n);
  WC.sky('#5BB8F2', '#D6F2FF', 660);
  // ground (cut away to show the pipes)
  const gg = ctx.createLinearGradient(0, 640, 0, H); gg.addColorStop(0, '#7A5232'); gg.addColorStop(1, '#4A2F1A');
  ctx.fillStyle = gg; ctx.fillRect(0, 660, W, H - 660);
  ctx.fillStyle = '#4CAF50'; ctx.fillRect(0, 645, W, 24);
  const flow = (pts, q, col = '#7FD8FF') => {
    if (q <= 0.01) return;
    const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]); };
    let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.setLineDash([L * q, L + 10]);
    ctx.strokeStyle = '#5E6B78'; ctx.lineWidth = 34; path(); ctx.stroke();
    ctx.strokeStyle = '#2B8FE0'; ctx.lineWidth = 20; path(); ctx.stroke();
    ctx.restore();
    if (q > 0.98) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.setLineDash([18, 22]); ctx.lineDashOffset = -t * 120; path(); ctx.stroke(); ctx.restore(); }
  };
  // 1. reservoir behind a dam
  ctx.fillStyle = '#2A8FE0'; ctx.beginPath(); ctx.moveTo(0, 470); ctx.lineTo(300, 470); ctx.lineTo(300, 660); ctx.lineTo(0, 660); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#B9C2CC'; ctx.beginPath(); ctx.moveTo(290, 420); ctx.lineTo(340, 420); ctx.lineTo(400, 660); ctx.lineTo(290, 660); ctx.closePath(); ctx.fill();
  WC.sea(0, 300, 470, t, { top: '#3AA6F5', bot: '#1A6CC0' });
  text('DAM', 190, 380, { font: '400 54px Anton', fill: '#fff', stroke: '#0A2A4A', lw: 10, ls: '3px' });
  // 2. the treatment plant
  flow([[340, 620], [620, 620]], 1);
  ctx.fillStyle = '#E8EEF4'; ctx.beginPath(); ctx.roundRect(600, 470, 330, 180, 14); ctx.fill();
  ctx.fillStyle = '#C3CFDB'; ctx.fillRect(600, 470, 330, 30);
  for (const x of [660, 765, 870]) { circle(x, 570, 40, '#2A8FE0', '#7E8C9A', 6); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, 570, 22, u * 2 + x, u * 2 + x + 2); ctx.stroke(); ctx.restore(); }
  text('SAFAI', 765, 430, { font: '400 54px Anton', fill: '#fff', stroke: '#0A2A4A', lw: 10, ls: '3px' });
  // 3. the water tank on its tower
  const tk = c('tankiyon') - 0.3, tq = clamp((u - tk) / 0.6);
  flow([[930, 620], [1010, 620], [1010, 300], [1080, 300]], tq);
  ctx.save(); ctx.globalAlpha *= clamp((u - tk) / 0.3);
  ctx.strokeStyle = '#6D7A88'; ctx.lineWidth = 12;
  for (const [a, b] of [[1095, 1060], [1245, 1280]]) { ctx.beginPath(); ctx.moveTo(a, 360); ctx.lineTo(b, 650); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(1080, 500); ctx.lineTo(1260, 500); ctx.stroke();
  ctx.fillStyle = '#DDE5EE'; ctx.beginPath(); ctx.roundRect(1070, 190, 200, 180, 20); ctx.fill();
  const lvl = 360 - 140 * ease((u - tk - 0.4) / 1.5);
  ctx.save(); ctx.beginPath(); ctx.roundRect(1080, 200, 180, 160, 14); ctx.clip(); ctx.fillStyle = '#2A8FE0'; ctx.fillRect(1080, lvl, 180, 360 - lvl + 10); ctx.restore();
  ctx.restore();
  text('TANKI', 1170, 150, { font: '400 54px Anton', fill: '#fff', stroke: '#0A2A4A', lw: 10, ls: '3px', alpha: clamp((u - tk) / 0.3) });
  // 4. pipes under the ground to the house
  const pp = c('pipes') - 0.3, pq = clamp((u - pp) / 0.9);
  flow([[1170, 370], [1170, 800], [1560, 800], [1560, 600]], pq);
  text('ZAMEEN KE NEECHE PIPES', 1360, 860, { font: '800 30px Poppins', fill: '#FFE7C7', ls: '1px', alpha: clamp((u - pp - 0.4) / 0.4) });
  // 5. the house and the tap
  ctx.fillStyle = '#FFCC80'; ctx.fillRect(1460, 430, 330, 220);
  ctx.fillStyle = '#E35D3A'; ctx.beginPath(); ctx.moveTo(1430, 440); ctx.lineTo(1625, 300); ctx.lineTo(1820, 440); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7A4A2A'; ctx.fillRect(1700, 520, 60, 130);
  ctx.fillStyle = '#9ED8FF'; ctx.fillRect(1490, 470, 70, 60);
  const nl = c('nal') - 0.2, nq = clamp((u - nl) / 0.3);
  // the tap (on the wall) and water pouring into a glass
  if (nq > 0) LK.glow(1625, 590, 170, '#7FD8FF', 0.5 * nq);
  ctx.fillStyle = '#B0BEC5'; ctx.strokeStyle = '#37474F'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(1520, 532, 120, 26, 8); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(1612, 532, 28, 62, 8); ctx.fill(); ctx.stroke();
  circle(1570, 522, 16, '#E53935', '#37474F', 3);
  if (nq > 0) {
    ctx.save(); ctx.globalAlpha *= nq; ctx.fillStyle = '#4FC3F7'; ctx.fillRect(1618, 594, 16, 48);
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.lineDashOffset = -t * 80;
    ctx.beginPath(); ctx.moveTo(1626, 596); ctx.lineTo(1626, 640); ctx.stroke(); ctx.restore();
  }
  chip('HAMARA NAL!', 1625, 240, u, nl, { bg: C.yellow, fg: C.ink, size: 48 });
};

// ======================================================================= hook: a dinosaur painting, "it may have drunk your water"
S.hook = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => WC.cue('hook', w, n);
  if (IMG.dino) { LK.backdrop('dino', u, d); LK.framed('dino', [240, 372, 1440, 501], u, d, { cam: [[0.5, 0.5, 1.0], [0.56, 0.52, 1.1]], filter: 'saturate(1.15) contrast(1.05)', line: '#FFFFFF', lw: 5, r: 22 }); }
  else WC.bg(t);
  const k = c('kyunki') - 0.15;
  chip('KYA AAP JAANTE HO?', W / 2, 122, u, 0.1, { bg: C.red, fg: '#fff', size: 38, until: k });
  LK.slam('TUMHARA PAANI, DINOSAUR NE BHI', W / 2, 212, u, 0.25, { font: LK.fit('TUMHARA PAANI, DINOSAUR NE BHI', '400 Anton', 96, 1700, '2px'), fill: '#fff', ls: '2px', lw: 14, until: k });
  LK.slam('PIYA HO SAKTA HAI!', W / 2, 306, u, 0.5, { font: '400 100px Anton', fill: C.yellow, ls: '2px', lw: 14, until: k });
  // then: the same water goes round and round
  const q = clamp((u - k - 0.15) / 0.4);
  if (q > 0) {
    const s = LK.pop(u, k + 0.15, 0.45);
    ctx.save(); ctx.translate(560, 215); ctx.scale(s, s);
    LK.glow(0, 0, 170, '#7FD8FF', 0.5);
    WC.loopArrow(0, 6, 112, t, 1, C.yellow);
    WC.drop(0, 22, 46, '#3DB5FF', { line: '#FFFFFF', lw: 5 });
    ctx.restore();
    LK.slam('WAHI PAANI,', 1060, 170, u, c('wahi') - 0.05, { font: '400 96px Anton', fill: '#fff', ls: '2px', lw: 14 });
    LK.slam('BAAR BAAR!', 1060, 280, u, c('baar') - 0.05, { font: '400 104px Anton', fill: C.yellow, ls: '2px', lw: 14 });
  }
};
