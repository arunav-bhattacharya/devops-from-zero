// node shot.cjs <out.png> <path in Grafana> [width height] : one picture of a page, with no sign-in, when nothing loads any more. NEED='91.7%': load the page again until this text is there
const { chromium } = require('playwright-core');
(async () => {
  const [out, url, w = 1440, h = 900] = process.argv.slice(2), G = process.env.GRAFANA, need = process.env.NEED;
  const b = await chromium.launch({ channel: 'chrome' }), p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 2 }), text = () => p.evaluate(() => document.body.innerText); p.setDefaultTimeout(60000);
  for (let i = 0, t; i < 30; i++) {
    await p.goto(G + url + (url.includes('?') ? '&' : '?') + 'theme=light');
    const bars = () => p.evaluate(() => document.querySelectorAll('[aria-label="Panel loading bar"]').length);
    await p.waitForTimeout(3000); for (let k = 0; k < 40 && (await p.locator('canvas, table, [data-testid*="Panel header"]').count() < 1 || await bars() || /\nCancel\n/.test(await text())); k++) await p.waitForTimeout(500);
    await p.waitForTimeout(800); t = await text(); if (!need || t.includes(need)) break;
  }
  await p.screenshot({ path: out }); console.log(out.replace(/.*\//, '') + ': ' + (await text()).replace(/\n+/g, ' | ').slice(-900)); await b.close();
})();
