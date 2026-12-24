// Buidl.so showcase beats, for the make-ui-showcase-vid skill: the pages in this folder, which are rebuilt from Figma.
// OUT is the Remotion project; MANIFEST overrides its manifest path so beats can be captured in parallel.
const out = process.env.OUT
export default {
  baseUrl: new URL('./', import.meta.url).href,
  chrome: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  outDir: `${out}/public/seq`,
  manifest: process.env.MANIFEST ?? `${out}/src/manifest.json`,
  width: 1600, height: 1000, scale: 2,
  ringColor: '#db2777',
  // 480 + 360 + 360 + 300 + 360 + 300 + 240 = 2400 frames = 40 s
  beats: [
    {
      name: 'feed', url: 'index.html?v=feed', dur: 480, recFromLoad: true,
      async run(s, page) {
        await s.until(page.locator('.post').first())
        for (let i = 0; i < 4; i++) await s.panelOf(`p${i}`, page.locator('.post').nth(i))
        await s.panelOf('stats', page.locator('#stats')); await s.panelOf('eco', page.locator('#eco'))
        s.rec = true; s.park(1180, 460); await s.wait(130)
        for (const t of [0.03, 0.27, 0.52, 0.76, 0.96]) { await s.movePt(1053 + 344 * t, 300, 32); await s.wait(18) }
        s.hide()
      },
    },
    {
      name: 'filters', url: 'index.html?v=feed', dur: 360,
      async run(s, page) {
        s.panel('list', [164, 155, 856, 625])
        s.rec = true; s.park(460, 330); await s.wait(50)
        for (const i of [1, 3]) { await s.moveTo(page.locator('#chips button').nth(i), 34); await s.wait(8); await s.click(); await s.wait(74) }
        s.hide()
      },
    },
    {
      name: 'programs', url: 'index.html?v=programs', dur: 360,
      async run(s, page) {
        await s.panelOf('hero', page.locator('.hero'))
        s.panel('list', [164, 349, 1272, 490])
        const q = page.locator('#search input')
        s.rec = true; s.park(1000, 520); await s.wait(50)
        await s.moveTo(q, 36, 0.4); await s.wait(6); await s.click(); await s.wait(10); s.hide()
        await s.type('Demo', 12)
      },
    },
    {
      name: 'tribe', url: 'index.html?v=tribe', dur: 300,
      async run(s, page) {
        const b = await s.box(page.locator('.ment').nth(3))
        s.panel('list', [164, 327, 1272, b.y + b.height + 16 - 327])
        s.rec = true; s.park(1240, 480); await s.wait(40)
        await s.moveTo(page.locator('#fb'), 34); await s.wait(8); await s.click(); await s.wait(22)
        await s.moveTo(page.locator('.menu button').nth(2), 28, 0.3); await s.wait(8); await s.click(); await s.wait(50)
        s.hide()
      },
    },
    {
      // nothing to click here, so no cursor: the gauge and bars draw in
      name: 'manager', url: 'index.html?v=manager', dur: 360, recFromLoad: true,
      async run(s, page) {
        for (const n of ['actions', 'insights', 'asks', 'faucet', 'mentors']) await s.panelOf(n, page.locator(`#${n}`))
        s.rec = true
      },
    },
    {
      name: 'investor', url: 'index.html?v=investor', dur: 300,
      css: '#rows .tr:nth-child(n+7){display:none}#updates{height:471px!important}',
      async run(s, page) {
        for (const n of ['top', 'updates', 'count', 'chains']) await s.panelOf(n, page.locator(`#${n}`))
        s.rec = true; s.park(860, 700); await s.wait(40)
        await s.moveTo(page.locator('#stack'), 34); await s.wait(8); await s.click(); await s.wait(22)
        await s.moveTo(page.locator('.menu button').nth(1), 26, 0.4); await s.wait(8); await s.click(); await s.wait(24); s.hide()
      },
    },
    {
      // close-up: open the panel and type, stop before Post
      name: 'ask', url: 'index.html?v=ask', dur: 240,
      async run(s, page) {
        const add = page.locator('#add'), h = (await s.box(page.locator('#panel'))).height / 0.98
        await s.panelOf('button', add)
        s.rec = true; s.park(960, 330); await s.wait(24)
        await s.moveTo(add, 28); await s.wait(6); await s.click(); s.hide()
        s.panel('form', [720, 290, 480, h]); await s.wait(26)
        await s.moveTo(page.locator('#t'), 24, 0.4); await s.click(); s.hide()
        await s.type('Find a first designer', 3)
      },
    },
  ],
}
