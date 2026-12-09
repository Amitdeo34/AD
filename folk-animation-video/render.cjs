// Renders animation.html frame by frame with headless Chromium and pipes the
// frames into ffmpeg, then muxes in music.wav.
//   node render.cjs stills 3,12,25          -> stills/frame_<t>.jpg (quick checks)
//   node render.cjs video [workers]         -> ghoonghat-ki-galti.mp4
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const FPS = 30, DURATION = 82, W = 1920, H = 1080;
const DIR = __dirname;
const PAGE = 'file://' + path.join(DIR, 'animation.html') + '?render=1';

async function openPage(browser) {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.goto(PAGE);
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function stills(times) {
  const browser = await chromium.launch();
  const page = await openPage(browser);
  fs.mkdirSync(path.join(DIR, 'stills'), { recursive: true });
  for (const t of times) {
    await page.evaluate(tt => window.renderFrame(tt), t);
    const out = path.join(DIR, 'stills', `frame_${String(t).padStart(5, '0')}.jpg`);
    await page.screenshot({ path: out, type: 'jpeg', quality: 85, clip: { x: 0, y: 0, width: W, height: H } });
    console.log(out);
  }
  await browser.close();
}

function ffmpegSegment(out) {
  return spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(FPS), out], { stdio: ['pipe', 'inherit', 'inherit'] });
}

async function renderRange(browser, f0, f1, out, tag) {
  const page = await openPage(browser);
  const ff = ffmpegSegment(out);
  const done = new Promise((res, rej) => ff.on('close', c => (c === 0 ? res() : rej(new Error('ffmpeg ' + c)))));
  for (let f = f0; f < f1; f++) {
    await page.evaluate(tt => window.renderFrame(tt), f / FPS);
    const buf = await page.screenshot({ type: 'jpeg', quality: 93, clip: { x: 0, y: 0, width: W, height: H } });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if ((f - f0) % 150 === 0) console.log(`[${tag}] frame ${f}/${f1}`);
  }
  ff.stdin.end();
  await done;
  await page.close();
}

async function video(workers) {
  const total = Math.round(DURATION * FPS);
  const browser = await chromium.launch();
  const per = Math.ceil(total / workers);
  const parts = [];
  const jobs = [];
  for (let w = 0; w < workers; w++) {
    const f0 = w * per, f1 = Math.min(total, f0 + per);
    const out = path.join(DIR, `part_${w}.mp4`);
    parts.push(out);
    jobs.push(renderRange(browser, f0, f1, out, 'w' + w));
  }
  await Promise.all(jobs);
  await browser.close();
  const list = path.join(DIR, 'parts.txt');
  fs.writeFileSync(list, parts.map(p => `file '${p}'`).join('\n'));
  const silent = path.join(DIR, 'video_silent.mp4');
  await run('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', silent]);
  const final = path.join(DIR, 'ghoonghat-ki-galti.mp4');
  await run('ffmpeg', ['-y', '-loglevel', 'error', '-i', silent, '-i', path.join(DIR, 'music.wav'),
    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', 'volume=-1.3dB', '-c:a', 'aac', '-b:a', '256k', '-ar', '48000',
    '-shortest', '-movflags', '+faststart', final]);
  parts.forEach(p => fs.unlinkSync(p)); fs.unlinkSync(list);
  console.log('wrote', final);
}

function run(cmd, args) {
  return new Promise((res, rej) => { const p = spawn(cmd, args, { stdio: 'inherit' }); p.on('close', c => (c === 0 ? res() : rej(new Error(cmd + ' ' + c)))); });
}

(async () => {
  const [mode, arg] = process.argv.slice(2);
  if (mode === 'stills') await stills(arg.split(',').map(Number));
  else if (mode === 'video') await video(Number(arg) || 3);
  else console.log('usage: node render.cjs stills 1,2,3 | video [workers]');
})().catch(e => { console.error(e); process.exit(1); });
