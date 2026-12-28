// node steps.cjs : what Grafana really asks for the graph [$__rate_interval] of the page windows, for some times on the screen
const { chromium } = require('playwright-core');
(async () => {
  const G = process.env.GRAFANA, b = await chromium.launch({ channel: 'chrome' });
  for (const t of ['30m', '6h', '24h', '7d', '30d']) {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } }), S = new Set();
    p.on('response', async (r) => { if (r.url().includes('/api/ds/query')) try { const j = await r.json(); for (const k of Object.values(j.results)) for (const f of k.frames) if (/interval|\[1m0s\]|m\d+s\]|s\]/.test(f.schema.meta.executedQueryString)) S.add(f.schema.meta.executedQueryString.replace(/\n/g, ' | ')); } catch (e) {} });
    await p.goto(`${G}/d/windows?from=now-${t}&to=now&viewPanel=panel-2`); await p.waitForTimeout(5000); console.log(t + ': ' + [...S].join('\n     ')); await p.close();
  }
  await b.close();
})();
