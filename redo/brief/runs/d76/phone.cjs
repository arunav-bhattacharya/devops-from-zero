// phone.cjs: the two pages in a new Chrome, and the new page in the same Chrome after "delete Crypto.prototype.randomUUID". shop-new listens on port 20762.
const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' }); console.log('Chrome', b.version());
  for (const cut of [false, true]) {
    const p = await b.newPage(), er = [], q = []; p.on('pageerror', e => er.push(String(e))); p.on('request', r => q.push(r.method() + ' ' + new URL(r.url()).pathname));
    await p.goto('http://localhost:20762/pay'); if (cut) await p.evaluate(() => { delete Crypto.prototype.randomUUID; });
    await p.click('#pay'); await p.waitForTimeout(500);
    console.log(cut ? 'without the command:' : 'normal:', JSON.stringify({ requests: q.filter(x => !/favicon/.test(x)), text: await p.textContent('#answer'), errors: er })); await p.close();
  }
  await b.close();
})();
