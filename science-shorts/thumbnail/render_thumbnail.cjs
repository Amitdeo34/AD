// node render.cjs <html> <out.png> <width> <height>
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [html, out, w, h] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +w || 1080, height: +h || 1920 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.resolve(html));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  console.log((await p.evaluate(() => [...document.fonts].map(f => f.family + ':' + f.status))).join(' '));
  await (await p.$('#t')).screenshot({ path: out });
  await b.close();
})();
