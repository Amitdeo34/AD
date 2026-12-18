// node thumb.cjs EP OUT.jpg  -> renders window.thumb() of anim/<EP>.js to a 1280x720 JPEG
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');
(async () => {
  const ep = process.argv[2] || 'ep1';
  const out = process.argv[3] || path.join(__dirname, 'out', ep, 'thumbnail.jpg');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('pageerror', (e) => { console.error(e); process.exitCode = 1; });
  await page.goto('file://' + path.join(__dirname, 'anim', 'index.html') + '?ep=' + ep);
  if (!(await page.evaluate(() => window.setup({})))) throw new Error('fonts did not load');
  const full = out + '.full.jpg';
  fs.writeFileSync(full, Buffer.from(await page.evaluate(() => window.thumb()), 'base64'));
  await browser.close();
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', full, '-vf', 'scale=1280:720:flags=lanczos', '-q:v', '2', out]);
  fs.unlinkSync(full);
  console.log(out);
})().catch((e) => { console.error(e); process.exit(1); });
