// node thumb.cjs OUT.jpg  -> renders anim/thumb.html to a 1280x720 JPEG
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
(async () => {
  const out = process.argv[2] || 'out/thumbnail.jpg';
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('pageerror', e => { console.error(e); process.exitCode = 1; });
  await page.goto('file://' + path.resolve(__dirname, 'anim/thumb.html'));
  const ok = await page.evaluate(() => window.setup({}));
  if (!ok) throw new Error('fonts did not load');
  const b64 = await page.evaluate(() => window.thumb());
  fs.writeFileSync(out + '.full.jpg', Buffer.from(b64, 'base64'));
  await browser.close();
})();
