// Scribble showcase beats, for the make-ui-showcase-vid skill: the pages in this folder, which are rebuilt from Figma.
// OUT is the Remotion project; MANIFEST overrides its manifest path so beats can be captured in parallel.
const out = process.env.OUT
export default {
  baseUrl: new URL('./', import.meta.url).href,
  chrome: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  outDir: `${out}/public/seq`,
  manifest: process.env.MANIFEST ?? `${out}/src/manifest.json`,
  width: 1600, height: 1000, scale: 2,
  ringColor: '#cbf36c',
  // 480 + 420 + 240 + 360 + 300 + 300 + 300 = 2400 frames = 40 s
  beats: [
    {
      // record from load so the gauge and timeline draw in, then hover the chart for its tooltip
      name: 'overview', url: 'dash.html?v=overview', dur: 480, recFromLoad: true,
      async run(s, page) {
        await s.until(page.locator('#vis'))
        for (let i = 0; i < 3; i++) await s.panelOf(`k${i}`, page.locator('.kpis .card').nth(i))
        await s.panelOf('vis', page.locator('#vis')); await s.panelOf('time', page.locator('#time'))
        s.rec = true; s.park(900, 700); await s.wait(130)
        for (const t of [0.14, 0.38, 0.62, 0.87]) { await s.movePt(675 + 882 * t, 440, 36); await s.wait(20) }
        s.hide()
      },
    },
    {
      name: 'queries', url: 'dash.html?v=queries', dur: 420,
      async run(s, page) {
        s.panel('list', [295, 82, 412, 893]); s.panel('detail', [708, 82, 867, 893])
        s.rec = true; s.park(560, 560); await s.wait(50)
        for (const i of [1, 4]) { await s.moveTo(page.locator('.q').nth(i), 36, 0.6); await s.wait(8); await s.click(); await s.wait(84) }
        s.hide()
      },
    },
    {
      // close-up: the model picker
      name: 'picker', url: 'dash.html?v=picker', dur: 240,
      async run(s, page) {
        s.panel('picker', [760, 260, 400, 326])
        s.rec = true; s.park(1010, 420); await s.wait(30)
        await s.moveTo(page.locator('.sel'), 30, 0.7); await s.wait(8); const a = s.f; await s.click(); await s.wait(24)
        await s.moveTo(page.locator('#mp .menu button').nth(2), 30, 0.6); await s.wait(8); const b = s.f; await s.click(); await s.wait(20); s.hide()
        s.panels.picker.collapse = { w: 400, h: 58, open: [a, b + 3], top: true }
      },
    },
    {
      // the switcher sits in the page header; it is moved to the empty left edge so its menu does not cover the cards
      name: 'competitors', url: 'dash.html?v=competitors', dur: 360,
      css: 'aside{visibility:hidden}#rival{position:fixed!important;left:20px;top:300px;z-index:50}',
      async run(s, page) {
        s.panel('rival', [8, 292, 263, 226])
        await s.panelOf('cmp', page.locator('#cmp')); await s.panelOf('ct', page.locator('#ct'))
        s.rec = true; s.park(200, 440); await s.wait(50)
        await s.moveTo(page.locator('.pickr'), 34, 0.6); await s.wait(8); const a = s.f; await s.click(); await s.wait(24)
        await s.moveTo(page.locator('#rival .menu button').nth(3), 30, 0.5); await s.wait(8); const b = s.f; await s.click(); s.hide()
        s.panels.rival.collapse = { w: 263, h: 54, open: [a, b + 3], top: true }
      },
    },
    {
      name: 'radar', url: 'dash.html?v=radar', dur: 300,
      async run(s, page) {
        await s.panelOf('convs', page.locator('#convs')); await s.panelOf('mix', page.locator('#mix'))
        s.rec = true; s.park(1300, 330); await s.wait(60)
        await s.moveTo(page.locator('.seg button').nth(1), 36); await s.wait(8); await s.click(); await s.wait(24); s.hide()
      },
    },
    {
      name: 'bounties', url: 'creators.html?v=home', dur: 300,
      async run(s, page) {
        s.panel('board', [402, 74, 1164, 643])
        const q = page.locator('.search input')
        s.rec = true; s.park(640, 260); await s.wait(40)
        await s.moveTo(q, 34, 0.4); await s.wait(6); await s.click(); await s.wait(10); s.hide()
        await s.type('team', 14)
      },
    },
    {
      // close-up: paste a link, pick a category, stop before Submit
      name: 'submit', url: 'creators.html?v=bounty', dur: 300,
      // hold the card at its open height, so the crop fits before and after the category appears
      css: '.sub{display:flex;flex-direction:column;height:318px}.sub .bd{flex:1;align-content:start}',
      async run(s, page) {
        const i = page.locator('.link input')
        const box = await s.box(page.locator('.sub'))
        s.panel('sub', [box.x, box.y, box.width, 318], { r: 8 })
        s.rec = true; s.park(1440, 520); await s.wait(34)
        await s.moveTo(i, 32, 0.4); await s.wait(6); await s.click(); await s.wait(16)
        await page.keyboard.insertText('https://medium.com/@me/lumen-review'); await s.wait(40)
        await s.moveTo(page.locator('.radio').first(), 30, 0.3); await s.wait(8); await s.click(); await s.wait(30); s.hide()
      },
    },
  ],
}
