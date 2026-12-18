'use strict';
/* Long video: "Ped khana kaise banate hain?" — hand-drawn scenes for engine/long.js (all other scenes are
   templates: see SCENES in episodes/photosynthesis.py). S[scene](u, sc, t): u = seconds since the scene started.
   This episode swaps the starry background of the templates for a leafy green one (PS.bg below). The plants,
   kids, the leaf kitchen, stomata, cells and the food chain are cartoons drawn here, not to scale. */

const PS = (() => {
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
  // point at fraction f (0..1) of a polyline
  function along(pts, f) {
    let L = 0; const seg = [];
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
    let d = clamp(f) * L;
    for (let i = 0; i < seg.length; i++) {
      if (d <= seg[i] || i === seg.length - 1) { const k = seg[i] ? d / seg[i] : 0; return [lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k)]; }
      d -= seg[i];
    }
    return pts[pts.length - 1];
  }
  // points of a quadratic curve (for along())
  function quad(x0, y0, cx, cy, x1, y1, n = 24) {
    const out = [];
    for (let i = 0; i <= n; i++) { const s = i / n; out.push([(1 - s) * (1 - s) * x0 + 2 * (1 - s) * s * cx + s * s * x1, (1 - s) * (1 - s) * y0 + 2 * (1 - s) * s * cy + s * s * y1]); }
    return out;
  }
  // n things moving along pts, starting at time a (seconds since the scene start), speed in lengths per second;
  // draw(x, y, alpha, i). Each one fades in at the start and out at the end; a0 fades them all.
  function flow(pts, n, u, a, speed, draw, a0 = 1) {
    if (u < a || a0 <= 0.01) return;
    for (let i = 0; i < n; i++) {
      const f = (u - a) * speed - i / n;
      if (f < 0) continue;
      const g = f % 1, [x, y] = along(pts, g);
      draw(x, y, a0 * Math.min(1, g * 7, (1 - g) * 7), i);
    }
  }

  // ------------------------------------------------------------------ background: deep leaf green, sun beams, drifting leaves
  function bg(t, o = {}) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0F5A33'); g.addColorStop(0.5, '#0A4027'); g.addColorStop(1, '#041C10');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    LK.glow(W * 0.16 + 50 * Math.sin(t * 0.05), H * 0.08, 900, o.tint || '#FFE27A', 0.24);
    LK.glow(W * 0.86, H * 0.82 + 30 * Math.sin(t * 0.04), 700, '#2EE67A', 0.12);
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 5; i++) {
      const x = -100 + i * 330 + 40 * Math.sin(t * 0.2 + i * 1.9);
      const gr = ctx.createLinearGradient(x, 0, x + 600, H);
      gr.addColorStop(0, 'rgba(255,240,170,0.10)'); gr.addColorStop(1, 'rgba(255,240,170,0)');
      ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 110, 0); ctx.lineTo(x + 720, H); ctx.lineTo(x + 480, H); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    const R = rng(o.seed || 33);
    for (let i = 0; i < 16; i++) {
      const x0 = R() * W, sp = 14 + R() * 22, ph = R() * (H + 200), s = 26 + R() * 36, r0 = R() * TAU, a = 0.07 + 0.09 * R();
      const y = -100 + ((t * sp + ph) % (H + 200)), x = x0 + 50 * Math.sin(t * 0.45 + i * 1.3);
      leaf(x, y, s * 2, s * 0.6, r0 + 0.6 * Math.sin(t * 0.6 + i), { col: '#6FE08F', dark: '#3DAA5F', alpha: a, vein: null });
    }
    ctx.save(); ctx.fillStyle = '#FFF3B0';
    for (let i = 0; i < 30; i++) {
      const x = (R() * W + t * (6 + R() * 10)) % W, y = (R() * H - t * (4 + R() * 8) + H * 40) % H, r = 1.5 + R() * 2.5;
      ctx.globalAlpha = (0.15 + 0.25 * R()) * (0.6 + 0.4 * Math.sin(t * 2 + i));
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }

  // ------------------------------------------------------------------ plants
  function leafPath(len, w) {
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * 0.22, -w * 1.15, len * 0.72, -w * 0.95, len, 0);
    ctx.bezierCurveTo(len * 0.72, w * 0.95, len * 0.22, w * 1.15, 0, 0);
    ctx.closePath();
  }
  // a leaf with its base at (x, y), pointing at angle rot (0 = right), length len, half-width about w
  function leaf(x, y, len, w, rot, o = {}) {
    const a = o.alpha ?? 1; if (a <= 0.01 || len < 2) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
    const g = ctx.createLinearGradient(0, -w, 0, w);
    g.addColorStop(0, o.col || '#4CC152'); g.addColorStop(1, o.dark || '#2C8A39');
    leafPath(len, w); ctx.fillStyle = g; ctx.fill();
    if (o.line) { ctx.strokeStyle = o.line; ctx.lineWidth = o.lw || 3; ctx.stroke(); }
    if (o.vein !== null) {
      ctx.strokeStyle = o.vein || 'rgba(225,255,205,0.55)'; ctx.lineCap = 'round';
      ctx.lineWidth = Math.max(1.5, w * 0.07); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(len * 0.94, 0); ctx.stroke();
      ctx.lineWidth = Math.max(1, w * 0.04);
      for (let k = 1; k <= 4; k++) {
        const px = len * k / 5.4, sw = w * 0.72 * Math.sin(Math.PI * Math.min(1, k / 5));
        ctx.beginPath(); ctx.moveTo(px, 0); ctx.quadraticCurveTo(px + len * 0.07, -sw * 0.5, px + len * 0.13, -sw);
        ctx.moveTo(px, 0); ctx.quadraticCurveTo(px + len * 0.07, sw * 0.5, px + len * 0.13, sw); ctx.stroke();
      }
    }
    ctx.restore();
  }
  // a young plant on the ground point (x, gy). o: grow 0..1, pale 0..1 (yellow, weak), stretch (taller, thinner),
  // n (leaves), leaf (leaf size), sway. Returns {top}.
  function plant(x, gy, s, t, o = {}) {
    const g = o.grow ?? 1; if (g <= 0.01) return { top: gy };
    const st = o.stretch || 1, pale = o.pale || 0, thin = 1 / Math.sqrt(st);
    const hgt = 230 * s * st * g, sway = (o.sway ?? 1) * 0.035 * Math.sin(t * 1.3 + x * 0.01);
    const stemCol = mix('#3E9B3E', '#CDBE62', pale), lc = mix('#58CC5A', '#EADB78', pale), ld = mix('#2C8A39', '#BCA94C', pale);
    ctx.save(); if (o.alpha !== undefined) ctx.globalAlpha *= o.alpha;
    ctx.translate(x, gy); ctx.rotate(sway);
    ctx.strokeStyle = stemCol; ctx.lineWidth = Math.max(3, 11 * s * thin); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(10 * s, -hgt * 0.5, 0, -hgt); ctx.stroke();
    const n = o.n || 3, ls = s * thin * (o.leaf || 1) * (1 - 0.3 * pale);
    for (let i = 0; i < n; i++) {
      const f = 0.35 + 0.5 * i / Math.max(1, n - 1), y = -hgt * f, k = clamp(g * 1.6 - i * 0.25);
      const size = ls * (1.05 - 0.25 * f) * k;
      leaf(0, y, 100 * size, 32 * size, i % 2 ? -0.45 + 0.75 * pale : Math.PI + 0.45 - 0.75 * pale, { col: lc, dark: ld });
    }
    const kt = clamp(g * 1.4 - 0.3);
    leaf(0, -hgt, 80 * ls * kt, 26 * ls * kt, -1.05 + 0.5 * pale, { col: lc, dark: ld });
    leaf(0, -hgt, 80 * ls * kt, 26 * ls * kt, Math.PI + 1.05 - 0.5 * pale, { col: lc, dark: ld });
    ctx.restore();
    return { top: gy - hgt };
  }
  // a clay pot whose rim top is at (x, gy); returns the soil level the plant grows from
  function pot(x, gy, s = 1) {
    ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(6, 132, 72, 12, 0, 0, TAU); ctx.fill();
    const g = ctx.createLinearGradient(-70, 0, 70, 0); g.addColorStop(0, '#A9502C'); g.addColorStop(0.45, '#DE7C4E'); g.addColorStop(1, '#93431F');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-66, 22); ctx.lineTo(66, 22); ctx.lineTo(50, 130); ctx.lineTo(-50, 130); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#E58B5E'; ctx.beginPath(); ctx.roundRect(-80, 0, 160, 28, 8); ctx.fill();
    ctx.fillStyle = '#4A2E1A'; ctx.beginPath(); ctx.ellipse(0, 4, 68, 9, 0, 0, TAU); ctx.fill();
    ctx.restore();
    return gy + 4 * s;
  }
  // a cartoon tree standing on gy (trunk base at x); about 565*s tall, canopy centre near (x, gy - 390*s)
  function tree(x, gy, s, t, o = {}) {
    const a = o.alpha ?? 1; if (a <= 0.01 || s <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, gy); ctx.scale(s, s);
    const sw = 6 * Math.sin(t * 0.9 + x);
    ctx.fillStyle = '#7A4E2C';
    ctx.beginPath(); ctx.moveTo(-34, 0); ctx.quadraticCurveTo(-18, -140, -22, -260); ctx.lineTo(22, -260); ctx.quadraticCurveTo(18, -140, 34, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#7A4E2C'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-10, -200); ctx.lineTo(-90, -300); ctx.moveTo(10, -210); ctx.lineTo(95, -310); ctx.stroke();
    const blobs = [[0, -390, 150], [-130, -320, 110], [130, -320, 110], [-70, -450, 110], [80, -455, 110], [0, -300, 120]];
    ctx.fillStyle = o.dark || '#2E8B3E'; for (const [bx, by, r] of blobs) { ctx.beginPath(); ctx.arc(bx + sw * 0.6 + 8, by + 10, r, 0, TAU); ctx.fill(); }
    ctx.fillStyle = o.col || '#46B550'; for (const [bx, by, r] of blobs) { ctx.beginPath(); ctx.arc(bx + sw, by, r * 0.92, 0, TAU); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.arc(-40 + sw, -470, 60, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // a grass tuft on (x, gy), w wide
  function grass(x, gy, w, h, t, col = '#5CC75A') {
    ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round';
    const n = Math.max(5, Math.round(w / 9));
    for (let i = 0; i < n; i++) {
      const bx = x - w / 2 + (i + 0.5) * w / n, hh = h * (0.6 + 0.4 * Math.abs(Math.sin(i * 2.3))), lean = (i - n / 2) * 2.2 + 6 * Math.sin(t * 1.5 + i);
      ctx.lineWidth = 5 + (i % 3); ctx.beginPath(); ctx.moveTo(bx, gy); ctx.quadraticCurveTo(bx + lean * 0.3, gy - hh * 0.6, bx + lean, gy - hh); ctx.stroke();
    }
    ctx.restore();
  }
  // the two guard cells of a stoma around its pore (centre x, y); p = how open (0..46), s = scale (412*s tall)
  function guard(x, y, p, s = 1, o = {}) {
    const hh = 150, b = 2 * p + 8;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
    const lens = () => { ctx.beginPath(); ctx.moveTo(0, -hh); ctx.quadraticCurveTo(b, 0, 0, hh); ctx.quadraticCurveTo(-b, 0, 0, -hh); ctx.closePath(); };
    lens(); ctx.strokeStyle = o.edge || '#2E7D32'; ctx.lineWidth = 128; ctx.stroke();
    lens(); ctx.strokeStyle = o.col || '#6CC45A'; ctx.lineWidth = 112; ctx.stroke();
    ctx.fillStyle = o.dots || '#1F6B24';
    for (let k = -3; k <= 3; k++) {
      const yy = k * 36, xx = b * 0.5 * (1 - (yy / hh) ** 2) + 28;
      circle(xx, yy, 9, o.dots || '#1F6B24'); circle(-xx, yy, 9, o.dots || '#1F6B24');
    }
    lens(); ctx.fillStyle = o.pore || '#163015'; ctx.fill();
    ctx.strokeStyle = o.edge || '#2E7D32'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(0, -hh - 62); ctx.lineTo(0, -hh + 2); ctx.moveTo(0, hh - 2); ctx.lineTo(0, hh + 62); ctx.stroke();
    ctx.restore();
  }
  // leaf skin under a microscope (drawn): wavy cells and a few stomata, filling the circle (cx, cy, r)
  function skin(cx, cy, r, t, o = {}) {
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip();
    ctx.fillStyle = '#CDEEB2'; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
    ctx.strokeStyle = '#86C46E'; ctx.lineWidth = 5;
    for (let row = -6; row <= 6; row++) {
      const y = cy + row * 62;
      ctx.beginPath(); for (let x = cx - r; x <= cx + r; x += 8) { const yy = y + 9 * Math.sin((x - cx) / 26 + row); x === cx - r ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke();
      for (let k = -5; k <= 5; k++) {
        const x = cx + k * 96 + (row % 2) * 48;
        ctx.beginPath(); for (let yy = y; yy <= y + 62; yy += 6) { const xx = x + 8 * Math.sin((yy - y) / 10 + k); yy === y ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } ctx.stroke();
      }
    }
    const ST = [[-150, -120], [60, -170], [170, 10], [-40, 40], [-190, 130], [90, 170], [-80, -260], [240, -110]];
    for (const [dx, dy] of ST) guard(cx + dx, cy + dy, o.open ?? 14, 0.17);
    ctx.restore();
  }
  // plant cells full of green chloroplasts (the circle cx, cy, r); glow 0..1 lights them up
  function cells(cx, cy, r, t, glow = 0) {
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip();
    ctx.fillStyle = '#E4F7CF'; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
    const cw = 150, chh = 96, R = rng(5);
    for (let row = -4; row <= 4; row++) for (let k = -3; k <= 3; k++) {
      const x = cx + k * cw + (row % 2 ? cw / 2 : 0) - cw / 2, y = cy + row * chh - chh / 2;
      ctx.fillStyle = '#F2FBE6'; ctx.strokeStyle = '#8FCB78'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.roundRect(x + 4, y + 4, cw - 8, chh - 8, 18); ctx.fill(); ctx.stroke();
      for (let j = 0; j < 7; j++) {
        const ang = t * 0.5 + j * TAU / 7 + R() * 0.5, px = x + cw / 2 + Math.cos(ang) * (cw / 2 - 26), py = y + chh / 2 + Math.sin(ang) * (chh / 2 - 22);
        if (glow > 0) LK.glow(px, py, 26, '#FFF59D', 0.5 * glow);
        ctx.fillStyle = mix('#2FA84F', '#7CF29A', glow * 0.6);
        ctx.beginPath(); ctx.ellipse(px, py, 15, 9, ang, 0, TAU); ctx.fill();
      }
    }
    ctx.restore();
  }

  // ------------------------------------------------------------------ people and things
  // a cartoon kid, front view; head centre (x, y), s scale (about 400*s tall with the body). o.mouth 'smile'|'o'|'chew'
  function kid(x, y, s, t, o = {}) {
    const a = o.alpha ?? 1; if (a <= 0.01 || s <= 0.01) return;
    const sk = o.skin || '#C98B5E', hair = '#2A1A10';
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    if (o.body !== false) {
      ctx.fillStyle = sk; ctx.fillRect(-20, 70, 40, 44);
      ctx.fillStyle = o.shirt || '#FF7A3D';
      ctx.beginPath(); ctx.moveTo(-60, 105); ctx.quadraticCurveTo(-120, 112, -125, 200); ctx.lineTo(-125, 290); ctx.lineTo(125, 290); ctx.lineTo(125, 200); ctx.quadraticCurveTo(120, 112, 60, 105); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.beginPath(); ctx.moveTo(-32, 105); ctx.lineTo(0, 142); ctx.lineTo(32, 105); ctx.closePath(); ctx.fill();
    }
    circle(-92, 8, 20, sk); circle(92, 8, 20, sk);
    circle(0, 0, 95, sk);
    ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(0, -5, 99, Math.PI * 1.02, Math.PI * 1.98);
    ctx.quadraticCurveTo(70, -42, 30, -50); ctx.quadraticCurveTo(0, -30, -22, -52); ctx.quadraticCurveTo(-62, -38, -97, -10); ctx.closePath(); ctx.fill();
    const blink = Math.sin(t * 1.7 + x * 0.01) > 0.985 ? 0.15 : 1;
    ctx.fillStyle = '#1B1B1B';
    ctx.beginPath(); ctx.ellipse(-34, 5, 11, 13 * blink, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(34, 5, 11, 13 * blink, 0, 0, TAU); ctx.fill();
    if (blink > 0.5) { circle(-30, 0, 4, '#fff'); circle(38, 0, 4, '#fff'); }
    circle(-58, 36, 14, 'rgba(255,110,110,0.32)'); circle(58, 36, 14, 'rgba(255,110,110,0.32)');
    const m = o.mouth || 'smile';
    if (m === 'o') { ctx.fillStyle = '#7A2E2E'; ctx.beginPath(); ctx.ellipse(0, 52, 13, 16, 0, 0, TAU); ctx.fill(); }
    else if (m === 'chew') { const k = Math.abs(Math.sin(t * 9)); ctx.fillStyle = '#7A2E2E'; ctx.beginPath(); ctx.ellipse(0, 50, 18, 4 + 10 * k, 0, 0, TAU); ctx.fill(); }
    else { ctx.strokeStyle = '#6B2A2A'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 30, 28, 0.18 * Math.PI, 0.82 * Math.PI); ctx.stroke(); }
    ctx.restore();
  }
  // a kid's silhouette standing on gy, h tall (the growth chart)
  function kidFull(x, gy, h, col, a = 1) {
    if (a <= 0.01) return;
    const r = h * 0.12, top = gy - h;
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineCap = 'round';
    circle(x, top + r, r, col);
    ctx.beginPath(); ctx.roundRect(x - h * 0.13, top + 2.15 * r, h * 0.26, h * 0.4, h * 0.06); ctx.fill();
    const ly = top + 2.15 * r + h * 0.36;
    ctx.fillRect(x - h * 0.11, ly, h * 0.09, gy - ly); ctx.fillRect(x + h * 0.02, ly, h * 0.09, gy - ly);
    ctx.lineWidth = h * 0.06;
    ctx.beginPath(); ctx.moveTo(x - h * 0.12, top + 2.5 * r); ctx.lineTo(x - h * 0.21, top + 2.2 * r + h * 0.3);
    ctx.moveTo(x + h * 0.12, top + 2.5 * r); ctx.lineTo(x + h * 0.21, top + 2.2 * r + h * 0.3); ctx.stroke();
    ctx.restore();
  }
  // a steel thali with roti, rice and dal (centre x, y)
  function thali(x, y, s) {
    if (s <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(8, 12, 230, 80, 0, 0, TAU); ctx.fill();
    const g = ctx.createLinearGradient(0, -80, 0, 80); g.addColorStop(0, '#F4F7FA'); g.addColorStop(1, '#8D99A6');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, 230, 80, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#C3CCD5'; ctx.beginPath(); ctx.ellipse(0, -2, 200, 66, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#E2B066'; ctx.beginPath(); ctx.ellipse(-100, -4, 74, 28, -0.1, 0, TAU); ctx.fill();
    ctx.fillStyle = '#B9803C'; for (const [px, py] of [[-120, -8], [-90, 6], [-70, -12], [-110, 10]]) { ctx.beginPath(); ctx.ellipse(px, py, 6, 3, 0, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(20, -16, 62, 26, 0, Math.PI, TAU); ctx.ellipse(20, -16, 62, 12, 0, 0, Math.PI); ctx.fill();
    ctx.fillStyle = '#9AA6B2'; ctx.beginPath(); ctx.ellipse(125, -8, 48, 20, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#F2B33D'; ctx.beginPath(); ctx.ellipse(125, -10, 40, 14, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#9AA6B2'; ctx.beginPath(); ctx.ellipse(30, 36, 44, 18, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#6DAA3A'; ctx.beginPath(); ctx.ellipse(30, 34, 36, 12, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // a glass of milk (centre x, y)
  function milk(x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#FFFDF5'; ctx.beginPath(); ctx.moveTo(-42, -50); ctx.lineTo(42, -50); ctx.lineTo(35, 85); ctx.lineTo(-35, 85); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(0, -50, 42, 9, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(200,230,255,0.9)'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-48, -90); ctx.lineTo(-36, 88); ctx.lineTo(36, 88); ctx.lineTo(48, -90); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(-30, -40, 10, 110);
    ctx.restore();
  }
  // a sugar cube
  function cube(x, y, s, a = 1) {
    if (a <= 0.01 || s <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    ctx.lineJoin = 'round'; ctx.strokeStyle = '#C9B67A'; ctx.lineWidth = 2.5;
    ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.rect(-22, -12, 34, 34); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#FFF6D6'; ctx.beginPath(); ctx.moveTo(-22, -12); ctx.lineTo(-10, -24); ctx.lineTo(24, -24); ctx.lineTo(12, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#EADDB0'; ctx.beginPath(); ctx.moveTo(12, -12); ctx.lineTo(24, -24); ctx.lineTo(24, 10); ctx.lineTo(12, 22); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  // a solar panel on a stand (centre x, y)
  function solar(x, y, s, t) {
    if (s <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = '#9AA4B2'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(0, 170); ctx.moveTo(-60, 170); ctx.lineTo(60, 170); ctx.stroke();
    const P = [[-170, -40], [140, -110], [180, 40], [-130, 110]];
    ctx.fillStyle = '#1D3B8F'; ctx.beginPath(); P.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#7FA8FF'; ctx.lineWidth = 3;
    const L = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
    for (let i = 1; i < 4; i++) { const p = L(P[0], P[3], i / 4), q = L(P[1], P[2], i / 4); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
    for (let i = 1; i < 6; i++) { const p = L(P[0], P[1], i / 6), q = L(P[3], P[2], i / 6); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
    ctx.strokeStyle = '#D7DEE8'; ctx.lineWidth = 8; ctx.beginPath(); P.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.stroke();
    const sh = ((t * 0.4) % 1.6) - 0.3;
    ctx.save(); ctx.beginPath(); P.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); const sx = -200 + sh * 400; ctx.moveTo(sx, -140); ctx.lineTo(sx + 60, -140); ctx.lineTo(sx + 10, 140); ctx.lineTo(sx - 50, 140); ctx.closePath(); ctx.fill();
    ctx.restore(); ctx.restore();
  }
  // an eye looking left
  function eye(x, y, s) {
    if (s <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1B1B1B'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(0, -55, 70, 0); ctx.quadraticCurveTo(0, 55, -70, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    circle(-12, 0, 27, '#5B3A1E'); circle(-12, 0, 13, '#111'); circle(-4, -8, 6, '#fff');
    ctx.restore();
  }
  // a cooking pot (handi), belly centre (x, y)
  function handi(x, y, s, t, o = {}) {
    if (s <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const g = ctx.createRadialGradient(-40, -30, 10, 0, 0, 130); g.addColorStop(0, '#E09A55'); g.addColorStop(0.6, '#A9602A'); g.addColorStop(1, '#6E3A16');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, 118, 84, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#8A4A1F'; ctx.fillRect(-68, -96, 136, 30);
    ctx.fillStyle = '#C77D3E'; ctx.beginPath(); ctx.ellipse(0, -96, 82, 17, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#3A1E0C'; ctx.beginPath(); ctx.ellipse(0, -96, 64, 10, 0, 0, TAU); ctx.fill();
    const st = o.steam ?? 0;
    if (st > 0.01) {
      ctx.strokeStyle = `rgba(255,255,255,${0.7 * st})`; ctx.lineWidth = 7; ctx.lineCap = 'round';
      for (let k = -1; k <= 1; k++) {
        const ph = (t * 0.8 + k * 0.33) % 1;
        ctx.globalAlpha = 1 - ph;
        ctx.beginPath(); for (let j = 0; j <= 10; j++) { const yy = -110 - j * 9 - ph * 50, xx = k * 34 + 10 * Math.sin(j * 0.8 + t * 3); j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke();
      }
    }
    ctx.restore();
  }
  // sun-yellow flames (the chulha) under (x, y)
  function flames(x, y, s, t, a = 1) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    LK.glow(0, -10, 150, '#FFB300', 0.55);
    for (let k = -2; k <= 2; k++) {
      const h = 70 + 18 * Math.sin(t * 9 + k * 1.7) - Math.abs(k) * 10, w = 26;
      ctx.fillStyle = k % 2 ? '#FFD54F' : '#FF9800';
      ctx.beginPath(); ctx.moveTo(k * 38 - w, 0); ctx.quadraticCurveTo(k * 38 - w, -h * 0.6, k * 38 + 4 * Math.sin(t * 7 + k), -h); ctx.quadraticCurveTo(k * 38 + w, -h * 0.6, k * 38 + w, 0); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
  // a gas bubble labelled CO₂ or O₂ (Anton has the subscript ₂)
  function gas(x, y, r, kind, a = 1) {
    if (a <= 0.01 || r <= 1) return;
    const co2 = kind === 'co2';
    ctx.save(); ctx.globalAlpha *= a;
    circle(x, y, r, co2 ? 'rgba(96,112,130,0.78)' : 'rgba(40,190,220,0.62)', co2 ? '#CFD8DC' : '#B2EBF2', Math.max(2, r * 0.09));
    ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.ellipse(x - r * 0.38, y - r * 0.42, r * 0.22, r * 0.13, -0.6, 0, TAU); ctx.fill();
    text(co2 ? 'CO₂' : 'O₂', x, y + r * 0.04, { font: `400 ${Math.round(r * (co2 ? 0.72 : 0.85))}px Anton`, fill: '#FFFFFF' });
    ctx.restore();
  }
  // a water drop (tip up) centred on its round part
  function drop(x, y, r, fill = '#4FC3F7', a = 1) {
    if (a <= 0.01 || r <= 0.5) return;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.beginPath(); ctx.moveTo(x, y - r * 1.75);
    ctx.bezierCurveTo(x + r * 0.35, y - r * 1.15, x + r, y - r * 0.55, x + r, y);
    ctx.arc(x, y, r, 0, Math.PI, false);
    ctx.bezierCurveTo(x - r, y - r * 0.55, x - r * 0.35, y - r * 1.15, x, y - r * 1.75);
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(x - r * 0.38, y - r * 0.2, r * 0.18, r * 0.32, 0.4, 0, TAU); ctx.fill();
    ctx.restore();
  }
  function sunIcon(x, y, r, t, a = 1) {
    if (a <= 0.01 || r <= 1) return;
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
  // dashed light rays from (x0, y0) to (x1, y1), moving
  function ray(x0, y0, x1, y1, t, a = 1, col = 'rgba(255,224,102,0.9)', lw = 7) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
    ctx.setLineDash([26, 22]); ctx.lineDashOffset = -t * 120;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    ctx.restore();
  }
  // a beam of coloured light from (x0, y0) towards (x1, y1), its head at q (0..1)
  function beam(x0, y0, x1, y1, q, col, lw = 22, a = 1) {
    if (q <= 0.01 || a <= 0.01) return;
    const x = lerp(x0, x1, q), y = lerp(y0, y1, q);
    ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
    ctx.strokeStyle = col; ctx.globalAlpha *= 0.3; ctx.lineWidth = lw * 2.2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
    ctx.globalAlpha /= 0.3; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = lw * 0.3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
    ctx.restore();
  }
  function arrow(x0, y0, x1, y1, q, col = '#FFFFFF', lw = 8) {
    if (q <= 0.01) return;
    const x = lerp(x0, x1, q), y = lerp(y0, y1, q), an = Math.atan2(y1 - y0, x1 - x0);
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - Math.cos(an) * lw * 1.5, y - Math.sin(an) * lw * 1.5); ctx.stroke();
    ctx.translate(x, y); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-lw * 3, -lw * 2); ctx.lineTo(-lw * 3, lw * 2); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function heart(x, y, s, col = '#FF4F7B') {
    if (s <= 0.01) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-70, -10, -40, -70, 0, -35); ctx.bezierCurveTo(40, -70, 70, -10, 0, 30); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function sky(top, bot, y0 = 0, y1 = H, x0 = 0, x1 = W) {
    const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, top); g.addColorStop(1, bot);
    ctx.fillStyle = g; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
  }
  function soil(x, y, w, h, r = 0) {
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#7A4E2C'); g.addColorStop(1, '#3E2615');
    ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
    const R = rng(9); ctx.fillStyle = 'rgba(0,0,0,0.18)';
    for (let i = 0; i < Math.round(w * h / 9000); i++) { ctx.beginPath(); ctx.ellipse(x + R() * w, y + 12 + R() * (h - 24), 4 + R() * 7, 3 + R() * 4, R() * 3, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  // a small white label with a coloured outline: pops in at a
  function tagL(str, x, y, u, a, col = '#1B5E20', size = 38, o = {}) { chip(str, x, y, u, a, Object.assign({ bg: '#FFFFFF', fg: col, size, line: col }, o)); }
  // a magnifying glass
  function lens(x, y, r, a = 1) {
    if (a <= 0.01 || r <= 1) return;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.strokeStyle = '#5D4037'; ctx.lineWidth = r * 0.28; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x + r * 0.72, y + r * 0.72); ctx.lineTo(x + r * 1.7, y + r * 1.7); ctx.stroke();
    circle(x, y, r, 'rgba(200,240,255,0.22)', '#ECEFF1', r * 0.13);
    ctx.restore();
  }
  return { cue, mix, along, quad, flow, bg, leaf, plant, pot, tree, grass, guard, skin, cells, kid, kidFull, thali, milk, cube,
           solar, eye, handi, flames, gas, drop, sunIcon, ray, beam, arrow, heart, sky, soil, tagL, lens };
})();

const PSC = { sun: '#FFB300', water: '#4FC3F7', air: '#B0BEC5', green: '#7CF29A', sugar: '#FFD54F', oxy: '#80DEEA', food: '#FF8A65', demo: '#CE93D8' };

// the templates' starry background becomes the leafy one in this episode (templates call LK.space / LK.bgFor)
LK.space = (t, o = {}) => PS.bg(t, o);
LK.bgFor = (p, u, d, t, key) => {
  const k = p.bg_photo || (p.bg === 'stars' ? null : key);
  if (k && IMG[k]) LK.backdrop(k, u, d, { filter: p.bg_filter });
  else PS.bg(t, { tint: p.tint });
};

// ======================================================================= hook: we eat and grow; does a tree eat? seed to tree
S.hook = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => PS.cue('hook', w, n);
  const l1 = c('line2') - 0.25, l2 = c('line3') - 0.25;
  const aA = 1 - clamp((u - l1) / 0.35), aB = clamp((u - l1) / 0.35) * (1 - clamp((u - l2) / 0.35)), aC = clamp((u - l2) / 0.35);
  PS.bg(t);
  // A: we eat, so we grow
  if (aA > 0.01) {
    ctx.save(); ctx.globalAlpha *= aA;
    const bade = c('bade') - 0.1;
    LK.glow(560, 430, 440, '#FFD54F', 0.22);
    PS.kid(560, 360, 1.25, t, { mouth: u < bade ? 'chew' : 'smile', shirt: '#FF7A3D' });
    PS.thali(560, 772, 1.12 * LK.pop(u, 0.1, 0.45));
    chip('KHANA!', 560, 172, u, c('khana') - 0.05, { bg: C.yellow, fg: C.ink, size: 50, rot: -0.04 });
    // growth chart on the right
    const gy = 840;
    ctx.save(); ctx.globalAlpha *= LK.fin(u, bade - 0.3); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(1040, gy); ctx.lineTo(1790, gy); ctx.stroke(); ctx.restore();
    [[1160, 300], [1410, 420], [1660, 540]].forEach(([x, h], i) => {
      const k = easeOutBack((u - bade - i * 0.28) / 0.45);
      if (k > 0.01) PS.kidFull(x, gy, h * k, ['#FFE082', '#FFD54F', '#FFC107'][i], clamp(k * 1.5));
    });
    PS.arrow(1180, 500, 1600, 280, clamp((u - bade - 0.7) / 0.5), C.yellow, 10);
    chip('BADE HOTE HAIN!', 1340, 180, u, bade + 0.4, { bg: C.yellow, fg: C.ink, size: 48 });
    ctx.restore();
  }
  // B: have you seen a tree eat?
  if (aB > 0.01) {
    ctx.save(); ctx.globalAlpha *= aB;
    LK.camera('tree', u - l1, d - l1, [[0.5, 0.5, 1.05], [0.5, 0.42, 1.2]]); grade(0.8);
    const g = ctx.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, 'rgba(0,0,0,0.6)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 420);
    LK.slam('KISI PED KO', W / 2, 175, u, c('ped') - 0.1, { font: '400 110px Anton', ls: '2px' });
    LK.slam('KHANA KHAATE DEKHA HAI?', W / 2, 300, u, c('khaate', 1) - 0.05, { font: '400 104px Anton', fill: C.yellow, ls: '2px' });
    PS.thali(W / 2, 770, 1.05 * LK.pop(u, c('khana', 1) - 0.1, 0.45));
    chip('?', 1270, 660, u, c('dekha'), { bg: C.yellow, fg: C.ink, size: 96, rot: 0.08 });
    ctx.restore();
  }
  // C: a little seed becomes a big tree. How?
  if (aC > 0.01) {
    ctx.save(); ctx.globalAlpha *= aC;
    const gy = 760, bj = c('beej') - 0.1, it = c('itna') - 0.1, ka = c('kaise') - 0.1;
    PS.soil(-20, gy, W + 40, 320);
    PS.grass(W / 2, gy + 4, W, 26, t, '#4CAF50');
    // the seed, and the photo of a seed just sprouting
    const sq = LK.pop(u, bj, 0.45);
    if (sq > 0.01) {
      ctx.save(); ctx.translate(420, gy + 40); ctx.scale(sq, sq); ctx.rotate(-0.3);
      ctx.fillStyle = '#8B5A2B'; ctx.beginPath(); ctx.ellipse(0, 0, 36, 22, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.ellipse(-10, -7, 12, 5, 0, 0, TAU); ctx.fill();
      ctx.restore();
      const pq = LK.pop(u, bj + 0.25, 0.5);
      if (pq > 0.01) { ctx.save(); ctx.translate(420, 430); ctx.scale(pq, pq); LK.disc('seedling', 0, 0, 210, 0.47, 0.5, 1.5, { ring: '#C5E1A5', lw: 10 }); ctx.restore(); }
      PS.tagL('CHHOTA SA BEEJ', 420, 840, u, bj + 0.2, '#5D4037', 38);
    }
    PS.arrow(670, 430, 1080, 430, clamp((u - it) / 0.5), '#FFFFFF', 12);
    const tq = ease((u - it) / 1.6);
    if (tq > 0.01) PS.tree(1400, gy, 1.05 * (0.15 + 0.85 * tq), t);
    PS.tagL('ITNA BADA PED!', 1400, 840, u, it + 1.0, '#1B5E20', 38);
    LK.slam('KAISE?', 875, 300, u, ka, { font: '400 130px Anton', fill: C.yellow, ls: '3px' });
    ctx.restore();
  }
};

// ======================================================================= what a plant needs: sun, water, carbon dioxide
S.needs = (u, sc, t) => {
  const c = (w, n = 0) => PS.cue('needs', w, n);
  PS.bg(t);
  const dh = c('dhoop') - 0.1, pa = c('paani') - 0.1, co = c('carbon') - 0.1, l4 = c('line4') - 0.25;
  // the little world on the left
  ctx.save(); ctx.beginPath(); ctx.roundRect(90, 130, 860, 730, 30); ctx.clip();
  PS.sky('#5FB0F2', '#D8F1FF', 130, 640);
  const sq = LK.pop(u, dh, 0.5);
  PS.sunIcon(250, 270, 70 * sq, t, 1);
  const rq = clamp((u - dh - 0.4) / 0.4);
  [[330, 330, 470, 420], [310, 360, 560, 470], [340, 300, 600, 380]].forEach(([a, b, x, y]) => PS.ray(a, b, x, y, t, rq));
  PS.soil(90, 640, 860, 230);
  PS.grass(520, 644, 860, 22, t, '#4CAF50');
  // water in the soil, drawn up to the plant
  const wq = clamp((u - pa) / 0.4);
  if (wq > 0) {
    const R = rng(4);
    for (let i = 0; i < 9; i++) PS.drop(160 + R() * 760, 700 + R() * 130, 13, '#4FC3F7', wq * (0.75 + 0.25 * Math.sin(t * 3 + i)));
    LK.glow(520, 740, 260, '#4FC3F7', 0.25 * wq);
    PS.flow([[400, 820], [470, 720], [520, 650]], 4, u, pa + 0.3, 0.5, (x, y, a) => PS.drop(x, y, 11, '#81D4FA', a));
    PS.flow([[660, 830], [580, 730], [524, 650]], 4, u, pa + 0.5, 0.5, (x, y, a) => PS.drop(x, y, 11, '#81D4FA', a));
  }
  PS.plant(520, 642, 1.5, t, { n: 4 });
  // carbon dioxide in the air, drifting to the leaves
  const cq = clamp((u - co) / 0.5);
  if (cq > 0) {
    for (let i = 0; i < 6; i++) {
      const ph = (u * 0.18 + i / 6) % 1, x0 = 880 - (i % 3) * 30, y0 = 220 + i * 60;
      const x = lerp(x0, 590, ph), y = lerp(y0, 420 + (i % 3) * 30, ph) + 18 * Math.sin(t * 2 + i);
      PS.gas(x, y, 30, 'co2', cq * Math.min(1, ph * 5, (1 - ph) * 5));
    }
  }
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(90, 130, 860, 730, 30); ctx.stroke(); ctx.restore();
  // right: three ingredient cards, then the breathing kid
  const ca = 1 - clamp((u - l4) / 0.4);
  if (ca > 0.01) {
    [[dh, 'DHOOP', 'SURAJ KI ROSHNI', PSC.sun], [pa, 'PAANI', 'MITTI SE', PSC.water], [co, 'CARBON DIOXIDE', 'HAWA MEIN CHHUPI GAS', PSC.air]].forEach(([a, title, sub, col], i) => {
      if (u < a) return;
      const k = easeOut((u - a) / 0.4), y = 175 + i * 220;
      ctx.save(); ctx.globalAlpha *= k * ca; ctx.translate((1 - k) * 80, 0);
      LK.panel(1010, y, 820, 180, 1, { r: 26, line: col, lw: 4 });
      circle(1068, y + 90, 30, col); text(String(i + 1), 1068, y + 93, { font: '400 42px Anton', fill: C.ink });
      if (i === 0) PS.sunIcon(1172, y + 90, 40, t, 1);
      else if (i === 1) PS.drop(1172, y + 104, 32, '#4FC3F7');
      else PS.gas(1172, y + 90, 46, 'co2');
      text(title, 1260, y + 66, { font: LK.fit(title, '400 Anton', 74, 540, '2px'), align: 'left', ls: '2px', fill: '#fff' });
      text(sub, 1262, y + 133, { font: '800 30px Poppins', align: 'left', ls: '1px', fill: col });
      ctx.restore();
    });
  }
  const kq = clamp((u - l4) / 0.4);
  if (kq > 0.01) {
    const sa = c('saans') - 0.1;
    PS.kid(1440, 400, 1.15, t, { mouth: u > sa ? 'o' : 'smile', shirt: '#7E57C2', alpha: kq });
    const path = PS.quad(1400, 470, 1050, 240, 640, 430);
    PS.flow(path, 6, u, sa + 0.2, 0.32, (x, y, a) => PS.gas(x, y, 30, 'co2', a));
    chip('HUM SAANS CHHODTE HAIN', 1440, 800, u, sa, { bg: '#FFFFFF', fg: '#4527A0', size: 38, line: '#7E57C2' });
    chip('PAUDHE ANDAR LETE HAIN', 655, 205, u, c('andar') - 0.1, { bg: C.yellow, fg: C.ink, size: 38 });
  }
};

// ======================================================================= roots drink, the stem carries the water up
const PS_ROOTS = (() => {
  const R = rng(77), segs = [], LEN = [95, 80, 64, 52, 42];
  function grow(x, y, ang, depth, parent) {
    ang = clamp(ang, 0.22, Math.PI - 0.22);
    const len = LEN[depth] * (0.85 + 0.3 * R()), x1 = x + Math.cos(ang) * len, y1 = y + Math.sin(ang) * len, id = segs.length;
    segs.push({ x0: x, y0: y, x1, y1, depth, parent, lw: Math.max(3, 17 - depth * 3.6) });
    if (depth < 4) {
      const n = depth === 0 ? 3 : 2;
      for (let k = 0; k < n; k++) grow(x1, y1, ang + (n === 3 ? (k - 1) * 0.85 : k ? 0.5 : -0.5) * (0.8 + 0.4 * R()), depth + 1, id);
    }
  }
  grow(615, 500, Math.PI / 2, 0, -1);
  const parents = new Set(segs.map((s) => s.parent));
  const paths = [];
  segs.forEach((s, i) => {
    if (parents.has(i)) return;
    const pts = [[s.x1, s.y1]]; let j = i;
    while (j >= 0) { pts.push([segs[j].x0, segs[j].y0]); j = segs[j].parent; }
    paths.push(pts);
  });
  return { segs, paths };
})();

S.roots = (u, sc, t) => {
  const c = (w, n = 0) => PS.cue('roots', w, n);
  PS.bg(t);
  const ja = c('jadein') - 0.1, ph = c('phaili'), pa = c('paani') - 0.1, st = c('straw') - 0.1, l3 = c('line3') - 0.25, na = c('nalliyon') - 0.1;
  const GY = 500, SX = 615;
  // soil and roots
  PS.soil(100, GY, 1060, 365, 26);
  PS.grass(630, GY + 4, 1060, 24, t, '#4CAF50');
  const rq = clamp((u - ja) / Math.max(1, ph + 0.8 - ja));
  ctx.save(); ctx.strokeStyle = '#F3E0C0'; ctx.lineCap = 'round';
  for (const s of PS_ROOTS.segs) {
    const k = clamp(rq * 5 - s.depth);
    if (k <= 0) continue;
    ctx.lineWidth = s.lw; ctx.beginPath(); ctx.moveTo(s.x0, s.y0); ctx.lineTo(lerp(s.x0, s.x1, k), lerp(s.y0, s.y1, k)); ctx.stroke();
  }
  ctx.restore();
  // water in the soil goes into the root tips and up the roots
  const wq = clamp((u - pa) / 0.4);
  if (wq > 0) {
    const R = rng(12);
    for (let i = 0; i < 14; i++) PS.drop(160 + R() * 940, 560 + R() * 270, 10, '#4FC3F7', wq * 0.55);
    PS_ROOTS.paths.forEach((pts, i) => PS.flow(pts, 2, u, pa + 0.2 + (i % 5) * 0.12, 0.42, (x, y, a) => circle(x, y, 8, `rgba(79,195,247,${a})`)));
  }
  // the stem (a cut-away with tubes from line 3) and the leaves
  const cut = clamp((u - l3) / 0.5);
  ctx.save();
  ctx.fillStyle = PS.mix('#3E9B3E', '#7BC86A', cut); ctx.beginPath(); ctx.roundRect(SX - 20, 200, 40, GY - 200 + 6, 14); ctx.fill();
  if (cut > 0) {
    ctx.globalAlpha *= cut; ctx.strokeStyle = '#C8F2B8'; ctx.lineWidth = 5;
    for (const dx of [-9, 0, 9]) { ctx.beginPath(); ctx.moveTo(SX + dx, GY); ctx.lineTo(SX + dx, 210); ctx.stroke(); }
  }
  ctx.restore();
  const lg = clamp((u - c('patton') + 0.2) / 0.5);
  [[405, Math.PI + 0.35, 240], [335, -0.35, 250], [278, Math.PI + 0.55, 200], [238, -0.6, 185], [212, -1.45, 100]].forEach(([y, r, len]) => {
    PS.leaf(SX, y, len, len * 0.3, r, { col: PS.mix('#58CC5A', '#9BE3FF', 0.35 * lg * (0.5 + 0.5 * Math.sin(t * 4 + y))), dark: '#2C8A39' });
  });
  // water up the stem's tubes to the leaves
  if (u > l3) {
    for (const dx of [-9, 0, 9]) PS.flow([[SX + dx, GY], [SX + dx, 210]], 4, u, l3 + 0.3 + (dx + 9) * 0.02, 0.45, (x, y, a) => circle(x, y, 7, `rgba(79,195,247,${a})`));
    [[405, Math.PI + 0.35, 240], [335, -0.35, 250], [278, Math.PI + 0.55, 200], [238, -0.6, 185]].forEach(([y, r, len], i) => {
      PS.flow([[SX, y], [SX + Math.cos(r) * len * 0.8, y + Math.sin(r) * len * 0.8]], 2, u, l3 + 1.0 + i * 0.15, 0.55, (x, yy, a) => circle(x, yy, 6, `rgba(129,212,250,${a})`));
    });
  }
  PS.tagL('JADEIN', 270, 590, u, ja + 0.3, '#5D4037', 40);
  PS.tagL('DOOR DOOR TAK!', 930, 800, u, c('door') - 0.1, '#5D4037', 36);
  PS.tagL('TANA', 760, 440, u, c('tane') - 0.1, '#1B5E20', 40);
  PS.tagL('PATTE', 860, 215, u, c('patton') - 0.1, '#1B5E20', 40);
  // right inset: a straw in a glass (line 2), then the stem's tiny tubes up close (line 3)
  const ia = clamp((u - st + 0.3) / 0.4), sA = ia * (1 - clamp((u - l3) / 0.4)), tA = clamp((u - l3) / 0.4);
  if (ia > 0.01) {
    const bx = 1240, by = 150, bw = 580, bh = 560;
    ctx.save(); ctx.globalAlpha *= ia; LK.panel(bx, by, bw, bh, 1, { r: 28, fill: 'rgba(8,30,18,0.78)', line: 'rgba(255,255,255,0.35)', lw: 3 }); ctx.restore();
    if (sA > 0.01) {
      ctx.save(); ctx.globalAlpha *= sA;
      const lv = 470 + 60 * ease((u - st) / 3);
      ctx.save(); ctx.beginPath(); ctx.moveTo(1430, 390); ctx.lineTo(1630, 390); ctx.lineTo(1605, 650); ctx.lineTo(1455, 650); ctx.closePath(); ctx.clip();
      ctx.fillStyle = '#FFB74D'; ctx.fillRect(1400, lv, 260, 300); ctx.restore();
      ctx.strokeStyle = 'rgba(220,240,255,0.9)'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(1424, 380); ctx.lineTo(1452, 656); ctx.lineTo(1608, 656); ctx.lineTo(1636, 380); ctx.stroke();
      ctx.strokeStyle = '#E53935'; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1555, 630); ctx.lineTo(1640, 230); ctx.stroke();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.setLineDash([12, 14]); ctx.lineDashOffset = -t * 90; ctx.beginPath(); ctx.moveTo(1555, 630); ctx.lineTo(1640, 230); ctx.stroke(); ctx.setLineDash([]);
      PS.flow([[1555, 625], [1640, 235]], 5, u, st + 0.2, 0.6, (x, y, a) => circle(x, y, 6, `rgba(255,183,77,${a})`));
      ctx.restore();
      chip('JAISE STRAW!', 1530, 770, u, st, { bg: C.yellow, fg: C.ink, size: 44, until: l3 });
    }
    if (tA > 0.01) {
      ctx.save(); ctx.globalAlpha *= tA;
      ctx.save(); ctx.beginPath(); ctx.roundRect(1440, 190, 180, 480, 30); ctx.clip();
      ctx.fillStyle = '#4E9F3D'; ctx.fillRect(1440, 190, 180, 480);
      for (const tx of [1470, 1510, 1550, 1590]) {
        ctx.fillStyle = '#B9EBA8'; ctx.fillRect(tx - 11, 190, 22, 480);
        PS.flow([[tx, 680], [tx, 180]], 4, u, l3 + 0.2 + (tx - 1470) * 0.004, 0.5, (x, y, a) => circle(x, y, 8, `rgba(41,121,255,${a})`));
      }
      ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(1440, 190, 180, 480, 30); ctx.stroke();
      ctx.restore();
      // zoom lines from the stem to the inset
      ctx.save(); ctx.globalAlpha *= tA * 0.4; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.setLineDash([10, 10]);
      ctx.beginPath(); ctx.moveTo(SX + 22, 330); ctx.lineTo(1440, 190); ctx.moveTo(SX + 22, 400); ctx.lineTo(1440, 670); ctx.stroke(); ctx.restore();
      chip('NANHI NANHI NALLIYAAN', 1530, 770, u, na, { bg: '#FFFFFF', fg: '#0B5FA5', size: 40, line: '#0B5FA5' });
    }
  }
};

// ======================================================================= stomata: tiny holes in the leaf
S.stoma = (u, sc, t) => {
  const c = (w, n = 0) => PS.cue('stoma', w, n);
  PS.bg(t);
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.3;
  const ZX = 1420, ZY = 480, ZR = 315;
  const la = 1 - clamp((u - l3) / 0.4);
  const mx = 640 + 20 * Math.sin(t * 0.7), my = 470 + 12 * Math.cos(t * 0.9);
  if (la > 0.01) {
    ctx.save(); ctx.globalAlpha *= la;
    PS.leaf(130, 560, 860, 250, -0.18, { col: '#6BD26B', dark: '#2F9A3F' });
    const mq = LK.pop(u, 0.25, 0.5);
    ctx.save(); ctx.globalAlpha *= 0.4 * clamp(mq); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.setLineDash([10, 10]);
    ctx.beginPath(); ctx.moveTo(mx, my - 95); ctx.lineTo(ZX - 60, ZY - ZR + 6); ctx.moveTo(mx, my + 95); ctx.lineTo(ZX - 60, ZY + ZR - 6); ctx.stroke(); ctx.restore();
    PS.lens(mx, my, 95 * mq, 1);
    ctx.restore();
  }
  const zq = LK.pop(u, 0.5, 0.6);
  if (zq > 0.01) {
    ctx.save(); ctx.translate(ZX, ZY); ctx.scale(zq, zq); ctx.translate(-ZX, -ZY);
    LK.glow(ZX, ZY, ZR * 1.3, '#B9F6CA', 0.25);
    PS.skin(ZX, ZY, ZR, t, { open: 10 + 8 * Math.sin(t * 1.5) });
    const pq = clamp((u - l2) / 0.6);
    if (pq > 0) { ctx.save(); ctx.beginPath(); ctx.arc(ZX, ZY, ZR, 0, TAU); ctx.clip(); photo('stoma', 0.52, 0.45, 1.45, [ZX - ZR, ZY - ZR, 2 * ZR, 2 * ZR], { alpha: pq }); ctx.restore(); }
    circle(ZX, ZY, ZR, null, '#FFFFFF', 8);
    ctx.restore();
  }
  chip('NANHE CHHED!', ZX, 128, u, c('chhed') - 0.1, { bg: C.yellow, fg: C.ink, size: 46, until: l2 });
  chip('AANKH SE NAHI DIKHTE!', 560, 830, u, c('aankh') - 0.1, { bg: '#FFFFFF', fg: '#1B5E20', size: 40, line: '#1B5E20', until: l3 });
  chip('STOMATA', ZX, 128, u, c('stomata'), { bg: C.yellow, fg: C.ink, size: 54 });
  PS.tagL('TAMATAR KI PATTI, MICROSCOPE SE', ZX, 838, u, c('microscope'), '#1B5E20', 30);
  // line 3: a stoma up close, opening and closing; carbon dioxide goes in
  if (u > l3) {
    const dq = clamp((u - l3) / 0.4), op = 0.5 + 0.5 * Math.sin((u - l3) * 1.9 - 1.2), p = lerp(4, 46, op);
    ctx.save(); ctx.globalAlpha *= dq;
    ctx.save(); ctx.beginPath(); ctx.roundRect(110, 160, 880, 680, 30); ctx.clip();
    ctx.fillStyle = '#BFE6A5'; ctx.fillRect(110, 160, 880, 680);
    ctx.strokeStyle = '#8CC873'; ctx.lineWidth = 6;
    for (let row = 0; row < 7; row++) { ctx.beginPath(); for (let x = 110; x <= 990; x += 10) { const y = 200 + row * 105 + 12 * Math.sin(x / 40 + row); x === 110 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
    PS.guard(550, 500, p, 1.2);
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(110, 160, 880, 680, 30); ctx.stroke();
    text(op > 0.5 ? 'KHULA' : 'BAND', 860, 760, { font: '400 64px Anton', fill: '#FFFFFF', stroke: '#1B5E20', lw: 10, alpha: clamp((Math.abs(op - 0.5) - 0.17) * 6), ls: '2px' });
    ctx.restore();
    const ca = c('carbon') - 0.2;
    PS.flow([[160, 200], [380, 330], [550, 500]], 5, u, ca, 0.42, (x, y, a, i) => PS.gas(x, y, 34 * (0.4 + 0.6 * Math.min(1, Math.hypot(x - 550, y - 500) / 140)), 'co2', a * dq));
    chip('PATTI KE ANDAR!', 760, 220, u, c('andar') - 0.1, { bg: C.yellow, fg: C.ink, size: 42 });
  }
};

// ======================================================================= chlorophyll: the green colour; red and blue taken, green sent back
S.chloro = (u, sc, t) => {
  const c = (w, n = 0) => PS.cue('chloro', w, n);
  PS.bg(t);
  const l2 = c('line2') - 0.1, l3 = c('line3') - 0.25;
  const a1 = 1 - clamp((u - l3) / 0.4), a2 = clamp((u - l3) / 0.4);
  if (a1 > 0.01) {
    ctx.save(); ctx.globalAlpha *= a1;
    const fq = LK.pop(u, 0.1, 0.5);
    ctx.save(); ctx.translate(410, 420); ctx.scale(fq, fq); ctx.translate(-410, -420);
    LK.framed('leaf', [100, 200, 620, 440], u, 9, { cam: [[0.5, 0.5, 1.0], [0.55, 0.5, 1.15]], line: '#7CF29A', lw: 5 });
    ctx.restore();
    const ZX = 1030, ZY = 430, ZR = 240, zq = LK.pop(u, 0.7, 0.5);
    ctx.save(); ctx.globalAlpha *= 0.4 * clamp(zq); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.setLineDash([10, 10]);
    circle(560, 420, 40, null, '#FFFFFF', 4);
    ctx.beginPath(); ctx.moveTo(575, 382); ctx.lineTo(ZX - 60, ZY - ZR + 8); ctx.moveTo(575, 458); ctx.lineTo(ZX - 60, ZY + ZR - 8); ctx.stroke(); ctx.restore();
    if (zq > 0.01) {
      ctx.save(); ctx.translate(ZX, ZY); ctx.scale(zq, zq); ctx.translate(-ZX, -ZY);
      const gl = u > l2 + 0.6 ? 0.6 + 0.4 * Math.sin(t * 4) : 0;
      PS.cells(ZX, ZY, ZR, t, gl);
      circle(ZX, ZY, ZR, null, '#FFFFFF', 8);
      ctx.restore();
    }
    chip('HARA RANG', 410, 720, u, c('hara') - 0.1, { bg: '#2E7D32', fg: '#FFFFFF', size: 46 });
    chip('CHLOROPHYLL', ZX, 745, u, c('chlorophyll'), { bg: C.yellow, fg: C.ink, size: 56 });
    // line 2: sunlight caught, like a solar panel
    const sq = LK.pop(u, l2, 0.5);
    PS.sunIcon(1330, 200, 58 * sq, t, 1);
    PS.ray(1290, 250, 1150, 330, t, clamp((u - l2 - 0.3) / 0.4));
    PS.ray(1370, 255, 1520, 380, t, clamp((u - c('solar') + 0.1) / 0.4));
    PS.solar(1620, 480, 0.95 * LK.pop(u, c('solar') - 0.15, 0.5), t);
    chip('JAISE SOLAR PANEL!', 1620, 720, u, c('solar') + 0.1, { bg: '#FFFFFF', fg: '#1D3B8F', size: 40, line: '#1D3B8F' });
    ctx.restore();
  }
  if (a2 > 0.01) {
    ctx.save(); ctx.globalAlpha *= a2;
    const SX = 230, SY = 230, PX = 560, PY = 380;
    PS.sunIcon(SX, SY, 78, t, 1);
    PS.beam(SX + 40, SY + 30, PX, PY, ease((u - l3) / 0.5), '#FFFDE7', 26);
    const rg = c('rang', 1) - 0.2, lq = c('laal') - 0.1, nq = c('neela') - 0.1, lt = c('lauta') - 0.2;
    chip('DHOOP MEIN CHHUPE RANG', 760, 165, u, rg, { bg: '#FFFFFF', fg: C.ink, size: 38 });
    const TR = [1025, 600], TG = [1110, 560], TB = [1195, 520];
    PS.leaf(820, 700, 660, 210, -0.45, { col: '#5ED35E', dark: '#2E8B3E' });
    const bq = (a) => ease((u - a) / 0.5);
    PS.beam(PX, PY, TR[0], TR[1], bq(rg), '#FF3B3B', 18);
    PS.beam(PX, PY, TG[0], TG[1], bq(rg + 0.15), '#2EE67A', 18);
    PS.beam(PX, PY, TB[0], TB[1], bq(rg + 0.3), '#3D7BFF', 18);
    // red and blue are taken in (they stop in the leaf, which glows); green bounces back to an eye
    const absorb = (x, y, a, col) => { if (u > a) { const k = (u - a) % 0.9; LK.glow(x, y, 50 + 60 * k, col, 0.5 * (1 - k)); circle(x, y, 14, '#FFFFFF'); } };
    absorb(TR[0], TR[1], lq, '#FF3B3B'); absorb(TB[0], TB[1], nq, '#3D7BFF');
    PS.tagL('LAAL: LE LIYA', 760, 575, u, lq, '#C62828', 34);
    PS.tagL('NEELA: LE LIYA', 900, 350, u, nq, '#1E50C8', 34);
    PS.eye(1700, 270, LK.pop(u, lt - 0.1, 0.4));
    PS.beam(TG[0], TG[1], 1630, 285, ease((u - lt) / 0.6), '#2EE67A', 18);
    PS.tagL('HARA: LAUTA DIYA', 1560, 430, u, lt + 0.3, '#1B5E20', 34);
    LK.slam('ISLIYE PATTE HARE!', 700, 820, u, c('isliye') - 0.05, { font: '400 96px Anton', fill: C.yellow, ls: '2px' });
    ctx.restore();
  }
};

// ======================================================================= the leaf kitchen: sun-fire, water + CO2 -> sugar + O2
S.kitchen = (u, sc, t) => {
  const c = (w, n = 0) => PS.cue('kitchen', w, n);
  PS.bg(t);
  const l2 = c('line2') - 0.2, l3 = c('line3') - 0.2, l5 = c('line5') - 0.3;
  const PX = 950, PY = 545, ST = [1180, 450];
  // the sun and the stem, then the big leaf
  PS.sunIcon(520, 165, 62, t, LK.fin(u, 0.05, 0.4));
  ctx.save(); ctx.strokeStyle = '#3E9B3E'; ctx.lineWidth = 26; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(40, 790); ctx.quadraticCurveTo(170, 600, 300, 560); ctx.stroke(); ctx.restore();
  PS.leaf(300, 560, 1300, 255, 0, { col: '#93E28C', dark: '#55BD55', vein: 'rgba(255,255,255,0.45)' });
  const ch = c('chulha') - 0.2;
  PS.ray(560, 215, PX - 40, PY + 70, t, clamp((u - ch) / 0.4), 'rgba(255,224,102,0.95)', 8);
  PS.ray(600, 200, PX + 30, PY + 70, t + 0.3, clamp((u - ch) / 0.4), 'rgba(255,224,102,0.95)', 8);
  PS.flames(PX, PY + 120, 1, t, clamp((u - ch) / 0.4));
  const cooking = clamp((u - c('milaakar') + 0.2) / 0.5) * (1 - clamp((u - l5) / 0.4));
  PS.handi(PX + 4 * cooking * Math.sin(t * 20), PY, LK.pop(u, c('rasoi') - 0.15, 0.5), t, { steam: cooking });
  PS.guard(ST[0], ST[1], 16 + 10 * Math.sin(t * 2), 0.16);
  chip('PATTI = RASOI', 1480, 190, u, c('rasoi'), { bg: '#FFFFFF', fg: '#1B5E20', size: 44, line: '#1B5E20', until: l2 });
  chip('DHOOP = CHULHA', 900, 165, u, c('chulha'), { bg: C.yellow, fg: C.ink, size: 44, until: l2 + 1.2 });
  // line 2: water along the midrib, carbon dioxide in through a stoma, sugar out of the pot
  const end2 = 1 - clamp((u - l3 - 0.4) / 0.5);
  PS.flow([[40, 790], [170, 640], [300, 560], [PX - 130, 560]], 5, u, c('paani') - 0.2, 0.42, (x, y, a) => PS.drop(x, y, 15, '#4FC3F7', a), end2);
  PS.flow([[1790, 130], [ST[0], ST[1]], [PX + 20, PY - 100]], 5, u, c('carbon') - 0.2, 0.36, (x, y, a) => PS.gas(x, y, 30, 'co2', a), end2);
  PS.tagL('PAANI', 300, 470, u, c('paani') - 0.1, '#0B5FA5', 38, { until: l3 + 0.4 });
  PS.tagL('CARBON DIOXIDE', 1640, 360, u, c('carbon'), '#455A64', 36, { until: l3 + 0.4 });
  const cz = c('cheeni') - 0.15;
  const cubes = [[PX - 75, PY - 165], [PX, PY - 195], [PX + 75, PY - 165]];
  const moveS = clamp((u - l3 - 0.2) / 1.6);
  cubes.forEach(([x, y], i) => {
    const k = LK.pop(u, cz + i * 0.15, 0.4);
    if (k <= 0.01) return;
    const m = clamp(moveS * 1.4 - i * 0.2);
    let px = x, py = y;
    if (m > 0) [px, py] = PS.along([[x, y], [PX - 160, 560], [300, 560], [170, 640], [40, 790]], m);
    PS.cube(px, py + 4 * Math.sin(t * 3 + i), 1.25 * k, 1 - clamp((m - 0.85) / 0.15));
  });
  chip('CHEENI!', PX, 275, u, cz + 0.2, { bg: C.yellow, fg: C.ink, size: 50, until: l3 });
  // line 3: the sweet food goes to the plant
  chip('MEETHA KHANA', PX, 275, u, c('meetha') - 0.1, { bg: C.yellow, fg: C.ink, size: 46, until: c('line4') - 0.3 });
  chip('BADHNE KI TAAKAT!', 330, 770, u, c('badhne') - 0.1, { bg: '#FFFFFF', fg: '#E65100', size: 40, line: '#E65100', until: l5 });
  // line 4: oxygen goes out through the stoma
  const ox = c('oxygen') - 0.2;
  PS.flow([[PX + 60, PY - 90], [ST[0], ST[1]], [1520, 140]], 6, u, ox, 0.34, (x, y, a) => PS.gas(x, y, 30, 'o2', a), 1 - clamp((u - l5) / 0.4));
  chip('OXYGEN BAHAR!', 1640, 340, u, c('oxygen') - 0.1, { bg: '#80DEEA', fg: C.ink, size: 42, until: l5 });
  PS.tagL('STOMATA', ST[0] + 10, ST[1] + 95, u, c('stomata') - 0.1, '#1B5E20', 32, { until: l5 });
  // line 5: its name, and the recipe
  if (u > l5) {
    const q = clamp((u - l5) / 0.4);
    ctx.save(); ctx.fillStyle = `rgba(3,20,10,${0.72 * q})`; ctx.fillRect(0, 0, W, H); ctx.restore();
    const ph = c('photosynthesis') - 0.1;
    LK.rays(W / 2, 300, 700, u, ph, C.yellow, 0.1);
    LK.slam('PHOTOSYNTHESIS', W / 2, 290, u, ph, { font: '400 140px Anton', fill: '#7CF29A', ls: '3px' });
    chip('PRAKASH SANSHLESHAN', W / 2, 445, u, c('prakash') - 0.1, { bg: C.yellow, fg: C.ink, size: 52 });
    const parts = [['DHOOP', PSC.sun], ['+', '#FFFFFF'], ['PAANI', PSC.water], ['+', '#FFFFFF'], ['CO₂', '#CFD8DC'], ['→', '#FFFFFF'], ['CHEENI', PSC.sugar], ['+', '#FFFFFF'], ['O₂', PSC.oxy]];
    const f = '400 84px Anton', gap = 26, ws = parts.map(([s]) => textW(s, f, '2px')), tot = ws.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
    let x = W / 2 - tot / 2;
    parts.forEach(([s, col], i) => {
      const a = ph + 0.2 + i * 0.16, k = LK.pop(u, a, 0.35);
      if (k > 0.01) { ctx.save(); ctx.translate(x + ws[i] / 2, 650); ctx.scale(k, k); text(s, 0, 0, { font: f, fill: col, ls: '2px', stroke: '#000', lw: 10 }); ctx.restore(); }
      x += ws[i] + gap;
    });
  }
};

// ======================================================================= we breathe the oxygen; plants take our carbon dioxide
S.breathe = (u, sc, t) => {
  const c = (w, n = 0) => PS.cue('breathe', w, n);
  PS.bg(t);
  const ox = c('oxygen') - 0.2, co = c('carbon') - 0.2, ds = c('dosti') - 0.1;
  ctx.save(); ctx.fillStyle = '#3E8E41'; ctx.beginPath(); ctx.moveTo(0, 790); ctx.quadraticCurveTo(W / 2, 730, W, 790); ctx.lineTo(W, 880); ctx.lineTo(0, 880); ctx.closePath(); ctx.fill(); ctx.restore();
  PS.grass(W / 2, 772, W, 26, t, '#5CC75A');
  PS.tree(1480, 800, 1.05, t);
  PS.kid(420, 420, 1.15, t, { mouth: u > co && ((u - co) % 2.2) < 1.2 ? 'o' : 'smile', shirt: '#29B6F6' });
  const top = PS.quad(1360, 360, 920, 40, 480, 400), bot = PS.quad(440, 500, 900, 820, 1330, 470);
  PS.flow(top, 7, u, ox, 0.3, (x, y, a) => PS.gas(x, y, 32, 'o2', a));
  PS.flow(bot, 7, u, co, 0.3, (x, y, a) => PS.gas(x, y, 32, 'co2', a));
  chip('OXYGEN', 920, 118, u, ox + 0.2, { bg: '#80DEEA', fg: C.ink, size: 46 });
  chip('PHOTOSYNTHESIS SE!', 1480, 140, u, c('photosynthesis') - 0.1, { bg: '#FFFFFF', fg: '#1B5E20', size: 38, line: '#1B5E20' });
  chip('CARBON DIOXIDE', 900, 745, u, co + 0.2, { bg: '#CFD8DC', fg: C.ink, size: 42 });
  if (u > ds) {
    const k = LK.pop(u, ds, 0.5);
    LK.glow(920, 440, 260, '#FF4F7B', 0.35 * clamp(k));
    PS.heart(920, 420, 1.9 * k * (1 + 0.06 * Math.sin(t * 6)));
    chip('DOSTI!', 920, 540, u, ds + 0.15, { bg: C.yellow, fg: C.ink, size: 56, rot: -0.04 });
  }
};

// ======================================================================= the ocean: phytoplankton make about half of the oxygen
S.ocean = (u, sc, t) => {
  const d = LK.dur(sc), c = (w, n = 0) => PS.cue('ocean', w, n);
  const l2 = c('line2') - 0.25, l3 = c('line3') - 0.25;
  const a1 = 1 - clamp((u - l2) / 0.4), a2 = clamp((u - l2) / 0.4) * (1 - clamp((u - l3) / 0.4)), a3 = clamp((u - l3) / 0.4);
  PS.bg(t, { tint: '#4FC3F7' });
  // the sea, and tiny green life in it (magnified)
  const plank = (cx, cy, r, n, seed) => {
    const R = rng(seed);
    for (let i = 0; i < n; i++) {
      const x = cx + (R() - 0.5) * 2 * r * 0.85 + 12 * Math.sin(t * 0.8 + i), y = cy + (R() - 0.5) * 2 * r * 0.85 + 10 * Math.cos(t * 0.7 + i * 2), kind = i % 3, rot = R() * 3 + t * 0.2;
      if (Math.hypot(x - cx, y - cy) > r - 18) continue;
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = ['#7CF29A', '#C6FF8A', '#5BD6A4'][kind]; ctx.strokeStyle = '#E8FFE8'; ctx.lineWidth = 2;
      if (kind === 0) { ctx.beginPath(); ctx.arc(0, 0, 14, 0, TAU); ctx.fill(); ctx.stroke(); circle(0, 0, 5, '#2E7D32'); }
      else if (kind === 1) { ctx.beginPath(); ctx.ellipse(0, 0, 26, 7, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
      else { for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.roundRect(k * 17 - 8, -8, 16, 16, 4); ctx.fill(); ctx.stroke(); } }
      ctx.restore();
    }
  };
  if (a1 > 0.01) {
    ctx.save(); ctx.globalAlpha *= a1;
    LK.camera('ocean', u, d, [[0.5, 0.55, 1.0], [0.5, 0.68, 1.25]]); grade(0.7);
    chip('SIRF PEDON SE NAHI!', 560, 200, u, c('sirf') - 0.1, { bg: C.yellow, fg: C.ink, size: 50, rot: -0.03 });
    const sm = c('samundar') - 0.1, zq = LK.pop(u, sm, 0.5);
    if (zq > 0.01) {
      ctx.save(); ctx.translate(1350, 600); ctx.scale(zq, zq);
      ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 230, 0, TAU); ctx.clip();
      const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 230); g.addColorStop(0, '#1F8FB0'); g.addColorStop(1, '#0B4A6B');
      ctx.fillStyle = g; ctx.fillRect(-230, -230, 460, 460);
      if (u > c('nanhe') - 0.2) plank(0, 0, 230, 26, 3);
      ctx.restore();
      ctx.restore();
      PS.lens(1350, 600, 230 * zq, 1);
    }
    chip('NANHE NANHE JEEV', 1350, 315, u, c('nanhe') - 0.1, { bg: '#FFFFFF', fg: '#0B5FA5', size: 44, line: '#0B5FA5' });
    ctx.restore();
  }
  if (a2 > 0.01) {
    ctx.save(); ctx.globalAlpha *= a2;
    const k = LK.pop(u, l2 + 0.1, 0.5);
    ctx.save(); ctx.translate(1240, 470); ctx.scale(k, k);
    LK.glow(0, 0, 420, '#80DEEA', 0.25);
    LK.disc('plankton', 0, 0, 330, 0.5, 0.5, 1.0, { ring: '#FFFFFF', lw: 10 });
    ctx.restore();
    LK.slam('PHYTOPLANKTON', 470, 380, u, c('phytoplankton') - 0.1, { font: '400 96px Anton', fill: '#7CF29A', ls: '2px' });
    chip('MICROSCOPE SE HI DIKHTE HAIN', 470, 520, u, c('itne') - 0.1, { bg: '#FFFFFF', fg: '#0B5FA5', size: 34, line: '#0B5FA5' });
    PS.tagL('MICROSCOPE SE DEKHE GAYE', 1240, 840, u, l2 + 0.6, '#0B5FA5', 28);
    ctx.restore();
  }
  if (a3 > 0.01) {
    ctx.save(); ctx.globalAlpha *= a3;
    const PX = 620, PY = 480, R = 270, ah = c('aadhi') - 0.2, q = ease((u - ah) / 0.9);
    LK.glow(PX, PY, R * 1.4, '#4FC3F7', 0.25);
    circle(PX, PY, R, '#4E9A5E', '#FFFFFF', 8);
    if (q > 0) {
      ctx.fillStyle = '#1E88E5'; ctx.beginPath(); ctx.moveTo(PX, PY); ctx.arc(PX, PY, R - 4, -Math.PI / 2, -Math.PI / 2 - Math.PI * q, true); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(PX, PY - R); ctx.lineTo(PX, PY + R); ctx.stroke();
    }
    text('SAMUNDAR', PX - R / 2, PY, { font: '400 50px Anton', fill: '#FFFFFF', ls: '2px', alpha: clamp(q * 2 - 1), stroke: '#0B3D6B', lw: 8 });
    text('ZAMEEN', PX + R / 2, PY, { font: '400 50px Anton', fill: '#FFFFFF', ls: '2px', alpha: clamp(q * 2 - 1), stroke: '#1B5E20', lw: 8 });
    text('PRITHVI KI OXYGEN', PX, PY - R - 50, { font: '800 36px Poppins', fill: '#FFFFFF', ls: '1px', alpha: LK.fin(u, l3 + 0.2), shadow: 10 });
    chip('VAIGYANIKON KA ANDAAZA (NOAA)', 1350, 240, u, c('vaigyanikon') - 0.1, { bg: '#FFFFFF', fg: '#0B3D6B', size: 32, line: '#0B3D6B' });
    LK.slam('LAGBHAG AADHI', 1350, 380, u, c('lagbhag') - 0.1, { font: '400 104px Anton', fill: C.yellow, ls: '2px' });
    LK.slam('SAMUNDAR SE!', 1350, 500, u, c('samundar', 1) - 0.1, { font: '400 84px Anton', fill: '#FFFFFF', ls: '2px' });
    const zy = c('zyaadatar') - 0.15;
    if (u > zy) {
      ctx.save(); ctx.beginPath(); ctx.moveTo(PX, PY); ctx.arc(PX, PY, R - 10, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.clip();
      plank(PX - R / 2, PY, R * 0.9, 22, 8); ctx.restore();
      const k = LK.pop(u, zy, 0.45);
      ctx.save(); ctx.translate(1075, 700); ctx.scale(k, k); LK.disc('plankton', 0, 0, 95, 0.45, 0.5, 1.6, { ring: '#FFFFFF', lw: 6 }); ctx.restore();
    }
    chip('ZYAADATAR: PHYTOPLANKTON', 1520, 700, u, zy + 0.2, { bg: '#7CF29A', fg: C.ink, size: 38 });
    ctx.restore();
  }
};

// ======================================================================= plants store their food: potato, sugarcane, fruit, grain
S.store = (u, sc, t) => {
  const c = (w, n = 0) => PS.cue('store', w, n);
  PS.bg(t);
  const GY = 420, X = 440, sb = c('sambhaal') - 0.2;
  // a potato plant, with its potatoes under the ground
  PS.soil(90, GY, 720, 440, 26);
  PS.grass(450, GY + 4, 720, 22, t, '#4CAF50');
  const POT = [[250, 610, 0], [400, 770, 1], [590, 690, 2], [700, 600, 3]];
  ctx.save(); ctx.strokeStyle = '#E8D7B0'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (const [x, y] of POT) { ctx.beginPath(); ctx.moveTo(X, GY + 10); ctx.quadraticCurveTo((X + x) / 2, y - 80, x, y); ctx.stroke(); }
  ctx.restore();
  const sw = clamp((u - sb) / 2.5);
  for (const [x, y, i] of POT) {
    const k = 0.7 + 0.3 * ease(sw * 1.3 - i * 0.1), r = 64 * k;
    ctx.save(); ctx.translate(x, y); ctx.rotate(i * 0.5);
    ctx.fillStyle = '#C8955B'; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.72, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#9C6B37'; for (const [ex, ey] of [[-0.4, -0.2], [0.3, 0.25], [0.1, -0.35]]) { ctx.beginPath(); ctx.ellipse(ex * r, ey * r, 5, 3, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  PS.plant(X, GY, 1.0, t, { n: 6, leaf: 1.15 });
  // sugar going down from the leaves to the potatoes
  for (const [x, y, i] of POT) PS.flow([[X, GY - 180], [X, GY + 10], [(X + x) / 2, y - 60], [x, y]], 3, u, sb + i * 0.2, 0.45, (px, py, a) => PS.cube(px, py, 0.45, a));
  chip('KHANE KA STORE!', 1330, 470, u, sb + 0.1, { bg: C.yellow, fg: C.ink, size: 62, rot: -0.03, until: c('aalu') - 0.3 });
  PS.tagL('AALU = TANA!', 620, 470, u, c('tana') - 0.1, '#5D4037', 36);
  // the photo cards
  const card = (key, box, a, title, sub, col, cam) => {
    if (u < a) return;
    const k = LK.pop(u, a, 0.45), [x, y, w, h] = box;
    ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); ctx.translate(-x - w / 2, -y - h / 2);
    LK.framed(key, box, u - a, 8, { cam, line: col, lw: 5, r: 24 });
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 24); ctx.clip();
    const g = ctx.createLinearGradient(0, y + h - 120, 0, y + h); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.85)');
    ctx.fillStyle = g; ctx.fillRect(x, y + h - 120, w, 120); ctx.restore();
    text(title, x + 24, y + h - 64, { font: '400 50px Anton', align: 'left', fill: col, ls: '2px', stroke: '#000', lw: 8 });
    text(sub, x + 26, y + h - 24, { font: '800 24px Poppins', align: 'left', fill: '#FFFFFF', ls: '1px' });
    ctx.restore();
  };
  card('potato', [850, 140, 460, 330], c('aalu') - 0.1, 'AALU', 'ZAMEEN KE NEECHE KA TANA', '#FFCC80', [[0.5, 0.5, 1.05], [0.5, 0.5, 1.2]]);
  card('cane', [1360, 140, 460, 330], c('ganne') - 0.1, 'GANNA', 'MEETHA RAS: CHEENI AUR GUD', '#C5E1A5', [[0.5, 0.55, 1.0], [0.5, 0.5, 1.15]]);
  card('banana', [850, 510, 460, 330], c('phal') - 0.1, 'PHAL', 'KELA, AAM, AMROOD', '#FFE082', [[0.5, 0.5, 1.05], [0.55, 0.5, 1.2]]);
  card('wheat', [1360, 510, 460, 330], c('gehun') - 0.1, 'ANAAJ', 'GEHUN AUR CHAWAL', '#FFD54F', [[0.5, 0.6, 1.0], [0.5, 0.6, 1.15]]);
};

// ======================================================================= the food chain: Sun -> grass -> cow -> milk -> you
S.chain = (u, sc, t) => {
  const c = (w, n = 0) => PS.cue('chain', w, n);
  PS.bg(t);
  const Y = 420, R = 125, XS = [230, 590, 960, 1330, 1690];
  const at = [c('dhoop') - 0.1, c('ghaas') - 0.1, c('gaay') - 0.1, c('doodh') - 0.15, 0.15];
  const names = ['SURAJ', 'GHAAS', 'GAAY', 'DOODH', 'TUM'], cols = [PSC.sun, '#7CF29A', '#FFCC80', '#FFFFFF', '#80DEEA'];
  const sh = c('shuruaat') - 0.1, fd = c('food') - 0.1;
  // arrows first (under the discs)
  for (let i = 0; i < 4; i++) {
    const a = Math.max(at[i], at[i + 1]) + 0.3, q = ease((u - a) / 0.5);
    PS.arrow(XS[i] + R + 12, Y, XS[i + 1] - R - 12, Y, q, 'rgba(255,255,255,0.9)', 10);
  }
  XS.forEach((x, i) => {
    const k = LK.pop(u, at[i], 0.45);
    if (k <= 0.01) return;
    const hl = i <= 1 ? clamp((u - sh) / 0.4) : 0;
    if (hl > 0) { LK.glow(x, Y, R * 1.8, '#FFF59D', 0.45 * hl); circle(x, Y, R + 16, null, C.yellow, 8 * hl); }
    ctx.save(); ctx.translate(x, Y); ctx.scale(k, k);
    circle(0, 0, R, 'rgba(8,30,18,0.85)', cols[i], 7);
    if (i === 0) PS.sunIcon(0, 0, 58, t, 1);
    else if (i === 1) { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R - 4, 0, TAU); ctx.clip(); ctx.fillStyle = '#6FBF4A'; ctx.fillRect(-R, 30, 2 * R, R); PS.grass(0, 40, 200, 90, t, '#8BE36A'); PS.grass(0, 52, 230, 70, t + 1, '#5CC75A'); ctx.restore(); }
    else if (i === 2) LK.disc('cow', 0, 0, R - 5, 0.47, 0.45, 1.2);
    else if (i === 3) PS.milk(0, 4, 0.95);
    else PS.kid(0, 10, 0.75, t, { body: false, mouth: 'smile' });
    ctx.restore();
    text(names[i], x, Y + R + 62, { font: '400 58px Anton', fill: cols[i], ls: '2px', stroke: '#000', lw: 8, alpha: clamp(k) });
  });
  chip('DOODH KAHAN SE?', 1510, 150, u, c('doodh') + 0.1, { bg: '#FFFFFF', fg: C.ink, size: 40, until: c('gaay') + 0.6 });
  PS.tagL('DHOOP SE KHANA BANATI HAI', 590, 760, u, c('banati') - 0.1, '#1B5E20', 32, { until: fd });
  if (u > fd) {
    LK.slam('FOOD CHAIN', 1150, 760, u, fd, { font: '400 100px Anton', fill: C.yellow, ls: '3px' });
    chip('SHURUAAT: HARE PAUDHE!', 410, 175, u, sh, { bg: C.yellow, fg: C.ink, size: 42 });
  }
};

// ======================================================================= a safe home experiment: one pot in the sun, one in a dark cupboard
S.demo = (u, sc, t) => {
  const c = (w, n = 0) => PS.cue('demo', w, n);
  PS.bg(t, { tint: '#FFE082' });
  const kh = c('khidki') - 0.1, al = c('almaari') - 0.1, pn = c('paani') - 0.1, ku = c('kuch') - 0.1;
  const hb = c('hara') - 0.1, pe = c('peela') - 0.1, bi = c('bina') - 0.1, wp = c('wapas') - 0.1;
  // the sunny window
  const WX = 100, WY = 150, WW = 540, WH = 520;
  ctx.save(); ctx.beginPath(); ctx.roundRect(WX, WY, WW, WH, 16); ctx.clip();
  PS.sky('#4FA9F5', '#CFEFFF', WY, WY + WH, WX, WX + WW);
  PS.sunIcon(WX + 140, WY + 130, 62, t, 1);
  ctx.fillStyle = '#7CC56A'; ctx.beginPath(); ctx.moveTo(WX, WY + WH); ctx.quadraticCurveTo(WX + WW / 2, WY + WH - 120, WX + WW, WY + WH - 40); ctx.lineTo(WX + WW, WY + WH); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.strokeStyle = '#F5E6CC'; ctx.lineWidth = 18; ctx.beginPath(); ctx.roundRect(WX, WY, WW, WH, 16); ctx.stroke();
  ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(WX + WW / 2, WY); ctx.lineTo(WX + WW / 2, WY + WH); ctx.moveTo(WX, WY + WH / 2); ctx.lineTo(WX + WW, WY + WH / 2); ctx.stroke();
  ctx.fillStyle = '#D9C3A0'; ctx.fillRect(WX - 40, 690, WW + 80, 22); ctx.restore();
  // sunlight falling in
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const lg = ctx.createLinearGradient(WX, WY, WX + 300, 720); lg.addColorStop(0, 'rgba(255,236,150,0.35)'); lg.addColorStop(1, 'rgba(255,236,150,0)');
  ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(WX + 40, WY + 40); ctx.lineTo(WX + WW, WY + 40); ctx.lineTo(WX + WW + 120, 700); ctx.lineTo(WX + 100, 700); ctx.closePath(); ctx.fill(); ctx.restore();
  // the dark cupboard (almaari), doors open
  const AX = 1290, AY = 140, AW = 520, AH = 700;
  ctx.save();
  ctx.fillStyle = '#8D5A34'; ctx.beginPath(); ctx.roundRect(AX - 24, AY - 24, AW + 48, AH + 48, 14); ctx.fill();
  ctx.fillStyle = '#120C08'; ctx.fillRect(AX, AY, AW, AH);
  ctx.fillStyle = '#5C3A20'; ctx.fillRect(AX, 690, AW, 18);
  ctx.fillStyle = '#A9713F';
  ctx.beginPath(); ctx.moveTo(AX - 24, AY - 24); ctx.lineTo(AX - 150, AY + 20); ctx.lineTo(AX - 150, AY + AH - 20); ctx.lineTo(AX - 24, AY + AH + 24); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(AX + AW + 24, AY - 24); ctx.lineTo(AX + AW + 100, AY + 10); ctx.lineTo(AX + AW + 100, AY + AH - 10); ctx.lineTo(AX + AW + 24, AY + AH + 24); ctx.closePath(); ctx.fill();
  circle(AX - 120, AY + AH / 2, 9, '#E6C27A'); circle(AX + AW + 78, AY + AH / 2, 9, '#E6C27A');
  ctx.restore();
  PS.tagL('DHOOP', WX + WW / 2, WY - 2, u, kh + 0.3, '#E65100', 36);
  PS.tagL('ANDHERA', AX + AW / 2, AY - 4, u, al + 0.3, '#4A148C', 36);
  // the two pots: start in the middle, then to the window and into the cupboard; B comes back at the end
  const mA = ease((u - kh) / 0.9), mB = ease((u - al) / 0.9), back = ease((u - wp) / 1.1), shiftA = ease((u - wp) / 0.8);
  const ax = lerp(lerp(860, 370, mA), 260, shiftA), bx0 = lerp(1080, AX + AW / 2, mB), bx = lerp(bx0, 500, back);
  const ay = 578, by = 578 - 60 * Math.sin(Math.PI * clamp((u - al) / 0.9)) * (1 - back) - 60 * Math.sin(Math.PI * clamp((u - wp) / 1.1));
  const later = ease((u - ku - 0.6) / 1.5);
  const gA = 1 + 0.25 * ease((u - hb) / 1.2), paleB = 0.9 * ease((u - pe) / 1.2) * (1 - 0.45 * ease((u - wp - 1.0) / 2.5)), strB = 1 + 0.55 * ease((u - pe) / 1.2);
  [[ax, ay, { grow: 0.6 + 0.4 * later * gA + 0.0, n: 4 }], [bx, by, { grow: 0.6 + 0.4 * later, n: 4, pale: paleB, stretch: strB }]].forEach(([x, y, o]) => {
    const gy = PS.pot(x, y, 0.85);
    PS.plant(x, gy, 0.95, t, o);
  });
  chip('BADON KI MADAD SE', 895, 190, u, c('bade') - 0.1, { bg: C.yellow, fg: C.ink, size: 40, until: kh });
  chip('DO EK JAISE PAUDHE', 895, 290, u, c('jaise') - 0.1, { bg: '#FFFFFF', fg: '#1B5E20', size: 36, line: '#1B5E20', until: kh });
  // watering, then a few days later
  if (u > pn && u < ku + 0.4) {
    const q = clamp((u - pn) / 0.3) * (1 - clamp((u - ku) / 0.4));
    for (const x of [ax, bx]) {
      ctx.save(); ctx.globalAlpha *= q; ctx.translate(x + 70, 330); ctx.rotate(-0.4);
      ctx.fillStyle = '#26A69A'; ctx.beginPath(); ctx.roundRect(-45, -30, 90, 60, 12); ctx.fill();
      ctx.strokeStyle = '#26A69A'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-100, -20); ctx.stroke();
      ctx.restore();
      for (let k = 0; k < 4; k++) { const f = ((u - pn) * 1.6 + k / 4) % 1; PS.drop(x - 30 + k * 8, 330 + f * 180, 7, '#4FC3F7', q * (1 - f)); }
    }
  }
  if (u > ku) {
    const q = LK.pop(u, ku, 0.4) * (1 - clamp((u - hb) / 0.4));
    if (q > 0.01) {
      ctx.save(); ctx.translate(965, 330); ctx.scale(q, q);
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.roundRect(-110, -110, 220, 230, 20); ctx.fill();
      ctx.fillStyle = C.red; ctx.beginPath(); ctx.roundRect(-110, -110, 220, 62, [20, 20, 0, 0]); ctx.fill();
      const day = 1 + Math.min(6, Math.floor(Math.max(0, u - ku) * 3));
      text(String(day), 0, 40, { font: '400 120px Anton', fill: C.ink });
      text('DIN', 0, -79, { font: '400 40px Anton', fill: '#FFFFFF', ls: '2px' });
      ctx.restore();
      chip('KUCH DIN BAAD...', 965, 540, u, ku + 0.2, { bg: C.yellow, fg: C.ink, size: 40, until: hb });
    }
  }
  PS.tagL('HARA BHARA!', 370, 790, u, hb + 0.3, '#1B5E20', 40, { until: wp });
  PS.tagL('PEELA, KAMZOR', AX + AW / 2, 790, u, pe + 0.3, '#8D6E00', 40, { until: wp });
  if (u > bi && u < wp + 0.3) {
    const q = 1 - clamp((u - wp) / 0.3);
    ctx.save(); ctx.globalAlpha *= q;
    LK.slam('BINA DHOOP', 965, 400, u, bi, { font: '400 92px Anton', fill: '#FFFFFF', ls: '2px' });
    LK.slam('KHANA NAHI!', 965, 510, u, bi + 0.35, { font: '400 92px Anton', fill: C.yellow, ls: '2px' });
    ctx.restore();
  }
  chip('WAPAS DHOOP MEIN!', 965, 300, u, wp + 0.2, { bg: C.yellow, fg: C.ink, size: 46 });
};
