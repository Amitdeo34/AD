// node render.js <html> <out.png> [objectPosition]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [html, out, pos] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.resolve(html));
  if (pos) await p.evaluate(v => document.getElementById('t').style.setProperty('--pos', v), pos);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  const fonts = await p.evaluate(() => [...document.fonts].map(f => f.family + ':' + f.status));
  console.log(fonts.join(' '));
  await (await p.$('#t')).screenshot({ path: out });
  await b.close();
})();
