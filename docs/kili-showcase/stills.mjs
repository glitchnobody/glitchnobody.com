// Stills for the portfolio case study: the Kili demo app in dark mode at 2x, with the demo's settings FAB hidden.
// usage: node stills.mjs <outDir> [name ...]
import { chromium } from 'playwright-core';
import fs from 'fs';

const BASE = 'https://kili-app-demo-test-not-public.vercel.app';
const out = process.argv[2];
const only = process.argv.slice(3);
fs.mkdirSync(out, { recursive: true });

const HIDE = '[class*="SettingsPanel-module"]{display:none!important}';
const shots = [
  // name, path, viewport [w,h], optional setup(page)
  ['adv-overview', '/advertiser/overview'],
  ['adv-campaigns', '/advertiser/campaigns'],
  ['adv-new', '/advertiser/campaigns/new'],
  ['adv-billing', '/advertiser/billing'],
  ['dev-overview', '/developer/overview'],
  ['dev-surfaces', '/developer/surfaces'],
  ['dev-earnings', '/developer/earnings'],
  ['ia', '/design/ia'],
  ['components', '/design/components'],
  ['c-button', '/design/components/button'],
  ['c-date-picker', '/design/components/date-picker'],
  ['c-select', '/design/components/select'],
  ['c-kpi-tile', '/design/components/kpi-tile'],
  ['c-trend-chart', '/design/components/trend-chart'],
  ['c-add-balance-modal', '/design/components/add-balance-modal'],
  ['c-create-campaign-wizard', '/design/components/create-campaign-wizard'],
  ['c-badge', '/design/components/badge'],
  ['phone-earnings', '/developer/earnings', [390, 844]],
  ['phone-overview', '/advertiser/overview', [390, 844]],
];

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome-stable', args: ['--hide-scrollbars'] });
for (const [name, p, vp = [1440, 900]] of shots) {
  if (only.length && !only.includes(name)) continue;
  const ctx = await browser.newContext({ viewport: { width: vp[0], height: vp[1] }, deviceScaleFactor: 2 });
  await ctx.addInitScript(`try{localStorage.setItem('theme','dark')}catch(e){};document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent=${JSON.stringify(HIDE)};document.head.appendChild(s)})`);
  const page = await ctx.newPage();
  await page.goto(BASE + p, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2200); // charts draw in
  const fab = await page.locator('button[aria-label="Settings"]').evaluateAll((els) => els.filter((e) => e.offsetParent && getComputedStyle(e).display !== 'none').length);
  await page.screenshot({ path: `${out}/${name}.png` });
  console.log(name, p, 'theme', await page.evaluate(() => document.documentElement.dataset.theme), 'visible fab', fab);
  await ctx.close();
}
await browser.close();
