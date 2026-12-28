// node where.cjs <out.png>: opens the closed row and takes the picture
const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' }), p = await b.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
  await p.goto(process.env.GRAFANA + '/d/campus?kiosk&theme=light'); await p.waitForTimeout(7000); await p.getByText(/^Where\?/).first().click(); await p.waitForTimeout(6000);
  await p.screenshot({ path: process.argv[2] }); console.log((await p.evaluate(() => document.body.innerText)).replace(/\n+/g, ' | ').slice(-700)); await b.close();
})();
