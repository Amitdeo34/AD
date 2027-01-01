// Renders the Masti Lab channel art from branding.html with headless Chromium.
//   node branding/branding.cjs OUT_DIR [--guides]
// Writes masti_lab_profile.png (800x800) and masti_lab_banner.jpg (2560x1440).
// --guides draws the YouTube safe areas in red, for checking only.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const out = process.argv[2];
  const guides = process.argv.includes('--guides');
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 2560, height: 1440 }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => { console.error('page error:', e.message); process.exitCode = 1; });
  for (const [what, file, type] of [['profile', 'masti_lab_profile.png', 'image/png'], ['banner', 'masti_lab_banner.jpg', 'image/jpeg']]) {
    await page.goto('file://' + path.join(__dirname, 'branding.html') + '?what=' + what);
    if (!(await page.evaluate((g) => window.draw(g), guides))) throw new Error('fonts did not load');
    const b64 = await page.evaluate((t) => document.getElementById('c').toDataURL(t, 0.92).split(',')[1], type);
    const name = guides ? file.replace(/\.(png|jpg)$/, '_guides.$1') : file;
    fs.writeFileSync(path.join(out, name), Buffer.from(b64, 'base64'));
    console.log(path.join(out, name));
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
