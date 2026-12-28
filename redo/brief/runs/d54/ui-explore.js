// Explore with two sides: join their times, mark a part of the graph, and read the time of both sides
const pane = (s, q, t) => ({ datasource: s, queries: [{ refId: 'A', datasource: { type: s, uid: s }, expr: q, range: true, queryType: 'range' }], range: { from: 'now-15m', to: 'now' } });
const P = { a: pane('prometheus', 'sum by (code) (rate(campus_responses_total{service="homework"}[1m]))'), b: pane('loki', '{service="homework"} | json | status >= 500') };
await p.setViewportSize({ width: 2200, height: 1100 });
await p.goto(G + '/explore?schemaVersion=1&orgId=1&panes=' + encodeURIComponent(JSON.stringify(P)) + '&theme=dark'); await p.waitForTimeout(8000);
const times = () => p.evaluate(() => [...document.querySelectorAll('[data-testid="data-testid TimePicker Open Button"]')].map((e) => (e.getAttribute('aria-label') || e.innerText).replace(/\n/g, ' ')));
console.log('before', await times()); await pic('explore-1');
const labels = () => p.evaluate(() => [...document.querySelectorAll('button')].map((e) => e.getAttribute('aria-label') || e.innerText).filter((x) => /sync|^split|oldest|newest|order/i.test(x || '')).join(' ; '));
if (process.env.SPLIT) { await p.goto(G + '/explore?schemaVersion=1&orgId=1&panes=' + encodeURIComponent(JSON.stringify({ a: P.a })) + '&theme=dark'); await p.waitForTimeout(5000); console.log('one side:', await labels()); await p.getByRole('button', { name: /split/i }).first().click(); await p.waitForTimeout(4000); console.log('after a click on Split:', await labels()); }
else console.log('two sides from an address:', await labels());
if (/Unsynced/.test(await labels())) { await p.locator('button[aria-label*="ynced" i]').first().click(); await p.waitForTimeout(1500); console.log('after a click on the chain:', await labels()); }
const c = p.locator('.uplot .u-over').first(), b = await c.boundingBox(); console.log('graph', JSON.stringify(b));
await p.mouse.move(b.x + b.width * .60, b.y + b.height / 2); await p.mouse.down(); await p.mouse.move(b.x + b.width * .75, b.y + b.height / 2, { steps: 12 }); await p.mouse.up(); await p.waitForTimeout(6000);
console.log('times after the mark', await times()); await pic(process.env.SPLIT ? 'explore-split' : 'explore-2');
