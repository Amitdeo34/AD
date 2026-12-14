// Renders frames of engine/index.html?ep=<TL.slug> with headless Chromium (1080x1920; a long video,
// TL.fmt 'long', is TL.width x TL.height = 1920x1080 and loads engine/long.js).
//   node render.cjs TIMELINE.json OUT.mp4 FIRST_FRAME END_FRAME   -> H.264 video part
//   node render.cjs TIMELINE.json OUT_DIR --times 1.5,20,33.2      -> JPEG stills (preview)
// Photos are passed in as data: URLs, so the canvas stays readable (file:// images would taint it).
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

(async () => {
  const [tlPath, out, a, b] = process.argv.slice(2);
  const TL = JSON.parse(fs.readFileSync(tlPath, 'utf8'));
  for (const [k, p] of Object.entries(TL.assets || {})) {
    TL.assets[k] = 'data:image/jpeg;base64,' + fs.readFileSync(path.resolve(path.dirname(tlPath), p)).toString('base64');
  }
  const browser = await chromium.launch();
  const long = TL.fmt === 'long';
  const page = await browser.newPage({ viewport: { width: long ? TL.width : 1080, height: long ? TL.height : 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => { console.error('page error:', e.message); process.exitCode = 1; });
  page.on('console', (m) => { if (m.type() === 'error') console.error('console:', m.text()); });
  await page.goto('file://' + path.join(__dirname, 'engine', 'index.html') + '?ep=' + TL.slug + (long ? '&fmt=long' : ''));
  const ok = await page.evaluate((tl) => window.setup(tl), TL);
  if (!ok) throw new Error('fonts did not load');

  if (a === '--times') {
    fs.mkdirSync(out, { recursive: true });
    for (const t of b.split(',').map(Number)) {
      const b64 = await page.evaluate(([f]) => window.frame(f, 0.9), [Math.round(t * TL.fps)]);
      fs.writeFileSync(path.join(out, `t_${t.toFixed(2).padStart(6, '0')}.jpg`), Buffer.from(b64, 'base64'));
    }
  } else {
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(TL.fps),
      '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17',
      '-pix_fmt', 'yuv420p', '-r', String(TL.fps), out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((r) => ff.on('close', r));
    for (let f = +a; f < +b; f++) {
      const b64 = await page.evaluate((i) => window.frame(i, 0.93), f);
      if (!ff.stdin.write(Buffer.from(b64, 'base64'))) await new Promise((r) => ff.stdin.once('drain', r));
    }
    ff.stdin.end();
    const code = await done;
    if (code) throw new Error('ffmpeg failed ' + code);
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
