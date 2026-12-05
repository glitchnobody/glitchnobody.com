import { chromium } from 'playwright-core';
const B = 'https://kili-app-demo-test-not-public.vercel.app';
const b = await chromium.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--hide-scrollbars'] });
const c = await b.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2 });
await c.addInitScript(`try{localStorage.setItem('theme','dark')}catch(e){};document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='[class*="SettingsPanel-module"]{display:none!important}';document.head.appendChild(s)})`);
const p = await c.newPage();
const union = (a, z, pad = 2) => { const x = Math.min(a.x, z.x) - pad, y = Math.min(a.y, z.y) - pad; return { x, y, width: Math.max(a.x + a.width, z.x + z.width) + pad - x, height: Math.max(a.y + a.height, z.y + z.height) + pad - y }; };
// smallest element with a card-ish class that contains the text
const card = async (text) => { const h = await p.evaluateHandle((t) => [...document.querySelectorAll('[class*="card"],[class*="Card"],[class*="panel"]')].filter((e) => e.textContent.includes(t)).sort((a, b) => a.offsetWidth * a.offsetHeight - b.offsetWidth * b.offsetHeight)[0], text); return h.asElement(); };
const openPop = async (path, name) => {
  await p.goto(B + path, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  const trig = p.locator('[class*="__section"] [class*="trigger"]').first(); const tb = await trig.boundingBox();
  await trig.click(); await p.waitForTimeout(700);
  const pop = await p.evaluateHandle(() => [...document.querySelectorAll('[role="listbox"],[role="dialog"],[class*="popover"],[class*="Popover"],[class*="listbox"],[class*="menu"]')].filter((e) => e.offsetWidth > 60 && e.offsetHeight > 60).sort((a, b) => b.offsetWidth * b.offsetHeight - a.offsetWidth * a.offsetHeight)[0]);
  const pe = pop.asElement(); if (!pe) { console.log(name, 'no popover'); return; }
  const pb = await pe.boundingBox(); await p.screenshot({ path: `parts/x-${name}.png`, clip: union(tb, pb, 4) }); console.log(name, union(tb, pb));
};
await openPop('/design/components/select', 'select-open');
await openPop('/design/components/date-picker', 'date-open');
await p.goto(B + '/advertiser/overview', { waitUntil: 'networkidle' }); await p.waitForTimeout(2500);
for (const [t, n] of [['Spend over time', 'trend'], ['Spend breakdown', 'breakdown']]) { const e = await card(t); if (e) { await e.screenshot({ path: `parts/x-${n}.png` }); console.log(n, await e.boundingBox()); } }
await b.close();
