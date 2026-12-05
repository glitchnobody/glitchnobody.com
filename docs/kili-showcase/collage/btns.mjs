import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--hide-scrollbars'] });
const c = await b.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
await c.addInitScript(`try{localStorage.setItem('theme','dark')}catch(e){};document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='[class*="SettingsPanel-module"]{display:none!important}';document.head.appendChild(s)})`);
const p = await c.newPage();
for (const [page, sel, name] of [['button', 'button[class*="btn"][class*="lg"]', 'btn'], ['icon-button', 'button[class*="btn"][class*="lg"]:not([disabled])', 'ibtn']]) {
  await p.goto('https://kili-app-demo-test-not-public.vercel.app/design/components/' + page, { waitUntil: 'networkidle' }); await p.waitForTimeout(2500);
  await p.mouse.move(0, 0);
  const hs = await p.$$(sel); let i = 0;
  for (const h of hs) { const cls = await h.evaluate((e) => e.className); if (!/primary|secondary|ghost|destructive|accent/.test(cls) || i >= 5) continue; await h.screenshot({ path: `parts/y-${name}-${i}.png` }); console.log(name, i, cls.replace(/\S*__\w+__/g, '')); i++; }
}
await b.close();
