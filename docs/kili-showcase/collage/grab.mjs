import { chromium } from 'playwright-core';
import fs from 'fs';
const out = 'parts'; fs.mkdirSync(out, { recursive: true });
const pages = process.argv.slice(2);
const b = await chromium.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args: ['--hide-scrollbars'] });
const c = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
await c.addInitScript(`try{localStorage.setItem('theme','dark')}catch(e){};document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='[class*="SettingsPanel-module"]{display:none!important}';document.head.appendChild(s)})`);
const p = await c.newPage();
for (const n of pages) {
  await p.goto('https://kili-app-demo-test-not-public.vercel.app/design/components/' + n, { waitUntil: 'networkidle' });
  await p.waitForTimeout(1800);
  // every example: the children of each section's content block (the block after its title)
  const handles = await p.$$('[class*="__section"] > :not([class*="sectionTitle"]) > *');
  let i = 0;
  for (const h of handles) {
    const bb = await h.boundingBox(); if (!bb || bb.width < 20 || bb.height < 12) continue;
    const txt = (await h.evaluate((e) => e.className.toString())).replace(/\S*__\w+__/g, '');
    await h.screenshot({ path: `${out}/${n}--${i}.png`, omitBackground: true }).catch(() => {});
    console.log(`${n}--${i}`, Math.round(bb.width) + 'x' + Math.round(bb.height), txt.slice(0, 40)); i++;
  }
}
await b.close();
