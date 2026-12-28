// node ui.cjs <steps.js>: runs the steps in Grafana with the default sign-in of the lab (localhost only). steps.js gets p (the page), pic(name) and G (the address)
const { chromium } = require('playwright-core'), fs = require('fs');
(async () => {
  const G = process.env.GRAFANA, R = process.env.RUNS + '/pics/', b = await chromium.launch({ channel: 'chrome' });
  const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, permissions: ['clipboard-read', 'clipboard-write'] }), p = await c.newPage(); p.setDefaultTimeout(30000);
  const pic = async (n) => { await p.waitForTimeout(1500); await p.screenshot({ path: R + n + '.png' }); };
  const words = async () => console.log((await p.evaluate(() => document.body.innerText)).replace(/\n+/g, ' | ').slice(0, 2500));
  if (!process.env.NOLOGIN) { for (let i = 0; i < 60; i++) { try { await p.goto(G + '/login'); break; } catch (e) { await p.waitForTimeout(2000); } } await p.fill('input[name=user]', 'admin'); await p.fill('input[name=password]', 'admin'); await p.click('button[type=submit]'); await p.waitForTimeout(2500); console.log('after sign-in:'); await words(); const s = p.getByText('Skip', { exact: true }); if (await s.count()) await s.click(); await p.waitForTimeout(1000); }
  try { await eval('(async()=>{' + fs.readFileSync(process.argv[2], 'utf8') + '})()'); } catch (e) { console.log('STOP ' + e.message.slice(0, 600)); await pic('ui-stop'); await words(); }
  await b.close();
})();
