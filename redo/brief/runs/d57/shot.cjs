// node shot.cjs PORT OUTFOLDER name=path ...: pictures of the pages of Jaeger (light, 1280 x 800, two pixels for one)
const { chromium } = require('playwright-core');
(async () => { const [port, out, ...l] = process.argv.slice(2); const b = await chromium.launch({ channel: 'chrome' }); const p = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 2, colorScheme: 'light' });
  for (const x of l) { const i = x.indexOf('='); await p.goto(`http://localhost:${port}${x.slice(i + 1)}`, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500); await p.screenshot({ path: `${out}/jaeger-${x.slice(0, i)}.png` }); console.log(x.slice(0, i), (await p.innerText('body')).replace(/\s+/g, ' ').slice(0, 900)); }
  await b.close(); })();
