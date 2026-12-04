// Kili showcase beats: the deployed design-UI demo, in dark mode, with the demo's settings FAB hidden.
export default {
  baseUrl: 'https://kili-app-demo-test-not-public.vercel.app/',
  chrome: '/usr/bin/google-chrome-stable',
  outDir: new URL('./video/public/seq', import.meta.url).pathname,
  manifest: new URL('./video/src/manifest.json', import.meta.url).pathname,
  scale: 2,
  ringColor: '#16a34a',
  hideCss: '[class*="SettingsPanel-module"],nextjs-portal,[data-nextjs-toast]{display:none!important}',
  // no real login: this only stores the dark theme, which the app reads from localStorage
  async login(page, cfg) {
    await page.goto(cfg.baseUrl + 'advertiser/overview');
    await page.evaluate(() => localStorage.setItem('theme', 'dark'));
  },
  // 480 + 300 + 420 + 420 + 360 + 240 + 180 = 2400 frames = 40 s
  beats: [
    {
      // record from load so the KPIs and charts draw in; then hover along the spend chart for real tooltips
      name: 'overview', url: 'advertiser/overview', dur: 480, recFromLoad: true,
      async run(s) {
        s.panel('kpis', [243, 85, 1646, 89], { r: 10 });
        s.panel('spend', [243, 198, 1270, 489], { r: 10 });
        s.panel('activity', [1529, 198, 360, 472], { r: 10 });
        s.rec = true; s.park(700, 760); await s.wait(110);
        for (const t of [0.15, 0.35, 0.55, 0.75, 0.92]) { await s.movePt(304 + 1192 * t, 470, 34); await s.wait(16); }
        s.hide();
      },
    },
    {
      // b-roll: the range filter switches the chart from monthly to weekly
      name: 'range', url: 'advertiser/overview', dur: 300,
      async run(s, page) {
        s.panel('chart', [243, 198, 1270, 489], { r: 10 });
        const dd = page.getByRole('button', { name: /Monthly/ }).first();
        const b = await s.box(dd);
        s.rec = true; s.park(b.x - 160, b.y + 220); await s.wait(30);
        await s.moveTo(dd, 34); await s.wait(10); await s.click(); await s.wait(26);
        await s.moveTo(page.getByText('Weekly', { exact: true }).first(), 26); await s.wait(8); await s.click(); await s.wait(60); s.hide();
      },
    },
    {
      // the campaigns table becomes the card grid
      name: 'campaigns', url: 'advertiser/campaigns', dur: 420,
      async run(s, page) {
        s.panel('tabs', [243, 85, 110, 32], { r: 8 });
        s.panel('view', [243, 125, 1646, 387], { r: 10 });
        const cards = page.getByText('Cards', { exact: true }).first();
        s.rec = true; s.park(560, 300); await s.wait(70);
        await s.moveTo(cards, 36); await s.wait(10); await s.click(); await s.wait(40); s.hide();
      },
    },
    {
      // step one of the wizard: type the ad content (never Next or Launch)
      name: 'wizard', url: 'advertiser/campaigns/new', dur: 420,
      async run(s, page) {
        const title = page.getByPlaceholder('Q4 launch');
        const head = page.getByPlaceholder(/headline/i);
        const t = await s.box(title), c = await s.box(page.getByRole('button', { name: 'Cancel' })), top = await s.box(page.getByText(/STEP 1 OF 3/i).first());
        s.panel('form', [t.x - 28, top.y - 40, t.width + 56, c.y + c.height + 24 - (top.y - 40)], { r: 12 });
        s.rec = true; s.park(t.x + t.width + 120, t.y + 40); await s.wait(30);
        await s.moveTo(title, 30, 0.2); await s.wait(6); await s.click(); await s.wait(8); s.hide();
        await s.type('Spring launch', 7); await s.wait(14);
        await s.moveTo(head, 26, 0.2); await s.wait(6); await s.click(); await s.wait(8); s.hide();
        await s.type('Ship faster with Acme', 6);
      },
    },
    {
      name: 'developer', url: 'developer/overview', dur: 360, recFromLoad: true,
      async run(s) {
        s.panel('kpis', [243, 85, 1646, 89], { r: 10 });
        s.panel('revenue', [243, 198, 1646, 376], { r: 10 });
        s.rec = true; s.park(900, 700); await s.wait(100);
        for (const t of [0.25, 0.5, 0.78]) { await s.movePt(304 + 1568 * t, 420, 36); await s.wait(18); }
        s.hide();
      },
    },
    {
      // the Add balance modal, a quick-pick amount, never Add
      name: 'billing', url: 'advertiser/billing', dur: 240,
      async run(s, page) {
        s.panel('balance', [243, 85, 815, 139], { r: 10 });
        const add = page.getByRole('button', { name: 'Add balance' }).first();
        s.rec = true; s.park(560, 330); await s.wait(20);
        await s.moveTo(add, 30); await s.wait(8); await s.click();
        // this modal is a plain div, not role=dialog
        await s.panelOfOverlay('modal', page.locator('[class*="AddBalanceModal-module"][class*="backdrop"]'));
        await s.wait(16);
        await s.moveTo(page.getByRole('button', { name: '$500', exact: true }).first(), 26); await s.wait(6); await s.click(); await s.wait(30); s.hide();
      },
    },
    {
      name: 'surfaces', url: 'developer/surfaces', dur: 180,
      async run(s, page) {
        s.panel('cards', [243, 118, 1646, 169], { r: 10 });
        const inst = page.getByRole('button', { name: 'Install' }).first();
        s.rec = true; s.park(500, 360); await s.wait(14);
        await s.moveTo(inst, 28); await s.wait(6); await s.click();
        await s.panelOfOverlay('modal');
        await s.wait(30); s.hide();
      },
    },
  ],
};
