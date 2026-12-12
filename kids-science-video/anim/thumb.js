'use strict';
/* YouTube thumbnail, drawn with the same props as the video (anim.js). */
window.thumb = () => {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  fillBg('#1E88E5', '#A8DCFF');
  ctx.save(); ctx.lineCap = 'butt';
  for (let i = 0; i < 7; i++) {
    ctx.strokeStyle = RAINBOW[i]; ctx.lineWidth = 44;
    ctx.beginPath(); ctx.arc(1400, 1180, 820 - i * 42, Math.PI, TAU); ctx.stroke();
  }
  ctx.restore();
  sun(170, 160, 100, 0.2);
  cloud(1760, 300, 0.85);
  cloud(140, 760, 0.9);
  hills('#7BD389', '#5DBB63');
  chiku(1450, 650, 2.15, 0.3, 0.75, { wave: 1, look: [-0.25, 0] });
  const big = (str, x, y, size, fill, rot) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    text(str, 0, 0, { font: `800 ${size}px Baloo`, fill, stroke: C.navy, lw: size * 0.15 });
    ctx.restore();
  };
  big('AASMAAN', 560, 270, 190, '#FFFFFF', -0.04);
  big('NEELA', 560, 500, 250, C.yellow, -0.04);
  big('KYUN?', 560, 720, 200, '#FFFFFF', -0.04);
  sticker('+ 6 aur science sawaal!', 560, 920, 1, 0, { bg: C.coral, fg: '#FFFFFF', size: 66, rot: -0.02 });
  return cv.toDataURL('image/jpeg', 0.95).split(',')[1];
};
