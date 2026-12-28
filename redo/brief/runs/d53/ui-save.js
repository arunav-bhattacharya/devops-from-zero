const B = async () => console.log('   BUTTONS ' + (await p.evaluate(() => [...document.querySelectorAll('button,a[role=button],[role=tab],[role=menuitem],[role=option],[role=radio],input,textarea')].map((e) => (e.innerText || e.getAttribute('aria-label') || e.placeholder || '').trim().replace(/\n/g, ' ')).filter(Boolean).join(' ; '))).replace(/^.*Undock menu ; /, '').slice(0, 2500));
const T = async (n, ...f) => { console.log('\n# ' + n); let ok = 0; for (const g of f) { try { await g(); ok = 1; break; } catch (e) { console.log('NO ' + e.message.split('\n')[0].slice(0, 160)); } } await pic('ui-' + n); if (process.env.TALK || !ok) { await words(); await B(); } return ok; };
const tx = (s) => p.getByText(s, { exact: true }).first().click({ timeout: 4000 }), rx = (r) => p.getByText(r).first().click({ timeout: 4000 }), al = (s) => p.locator(`[aria-label*="${s}" i]`).first().click({ timeout: 4000 });
const Q = 'sum(rate(campus_responses_total{service="courses", code=~"5.."}[1m])) / sum(rate(campus_responses_total{service="courses"}[1m]))';

const box = (label) => p.locator(`xpath=//*[normalize-space(text())="${label}"]/following::input[1]`).first();
await p.goto(G + '/d/campus'); await p.waitForTimeout(3000);
await T('x1', async () => { await al('export'); await rx(/Export as code/); await p.waitForTimeout(1000); await rx(/Advanced options/); });
process.env.TALK = '1'; await T('x2', () => tx('Classic')); delete process.env.TALK;
await p.goto(G + '/d/campus'); await p.waitForTimeout(3000); await T('e1', () => tx('Edit')); await T('save', () => rx(/^Save/));
