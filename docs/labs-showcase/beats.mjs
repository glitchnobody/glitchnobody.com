// Labs showcase beats, for the make-ui-showcase-vid skill: real blocks on the live site, each cropped around its stage.
// OUT is the Remotion project; MANIFEST overrides its manifest path so beats can be captured in parallel.
const out = process.env.OUT
const around = (w, h) => [776 - w / 2, 534 - h / 2, w, h] // the stage is centred here at 1600x1000
const drag = async (s, x, y, frames) => { await s.page.mouse.down(); await s.wait(4); await s.movePt(x, y, frames); await s.page.mouse.up(); await s.tick() }
export default {
  baseUrl: 'https://labs.glitchnobody.com/blocks/',
  chrome: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  outDir: `${out}/public/seq`,
  manifest: process.env.MANIFEST ?? `${out}/src/manifest.json`,
  width: 1600, height: 1000, scale: 2,
  ringColor: '#0d0d0d',
  // 420 + 300 + 240 + 300 + 360 + 300 + 240 + 240 = 2400 frames = 40 s
  beats: [
    {
      // the knobs are props: more toasts, then hover to unfold them
      name: 'toasts', url: 'toast-stack', dur: 420,
      async run(s) {
        s.panel('stage', around(460, 480), { r: 12 }); s.panel('knobs', [1286, 78, 296, 392], { r: 12 })
        s.rec = true; s.park(1420, 260); await s.wait(40)
        await s.movePt(1434, 125, 34); await s.wait(6); await drag(s, 1500, 125, 40); await s.wait(16)
        await s.movePt(780, 545, 44); await s.wait(110); await s.movePt(940, 660, 30); s.hide()
      },
    },
    {
      name: 'donut', url: 'storage-donut', dur: 300,
      async run(s) {
        s.panel('stage', around(420, 380), { r: 12 })
        s.rec = true; s.park(776, 640); await s.wait(40)
        for (const [x, y] of [[882, 470], [860, 640], [738, 650]]) { await s.movePt(x, y, 30); await s.wait(34) }
        s.hide()
      },
    },
    {
      name: 'toggle', url: 'liquid-toggle', dur: 240,
      async run(s, page) {
        s.panel('stage', around(300, 200), { r: 12 })
        s.rec = true; s.park(840, 600); await s.wait(36)
        await s.moveTo(page.locator('.lqt'), 28); await s.wait(6); await s.click(); await s.wait(64); await s.click(); await s.wait(40); s.hide()
      },
    },
    {
      name: 'compare', url: 'gooey-compare', dur: 300,
      async run(s) {
        s.panel('stage', around(420, 320), { r: 12 })
        s.rec = true; s.park(800, 620); await s.wait(36)
        await s.movePt(776, 534, 26); await s.wait(6)
        await s.page.mouse.down(); await s.wait(4)
        await s.movePt(672, 534, 50); await s.wait(8); await s.movePt(880, 534, 70); await s.wait(8); await s.movePt(790, 534, 36)
        await s.page.mouse.up(); await s.wait(10); s.hide()
      },
    },
    {
      name: 'views', url: 'view-switcher', dur: 360,
      async run(s, page) {
        s.panel('stage', around(440, 360), { r: 12 })
        s.rec = true; s.park(760, 560); await s.wait(40)
        for (const i of [1, 2]) { await s.moveTo(page.locator('.vsw-chip').nth(i), 32); await s.wait(6); await s.click(); await s.wait(74) }
        s.hide()
      },
    },
    {
      name: 'cards', url: 'card-stack', dur: 300,
      async run(s) {
        s.panel('stage', around(760, 420), { r: 12 })
        s.rec = true; s.park(800, 640); await s.wait(36)
        for (const x of [960, 590]) { await s.movePt(776, 560, 26); await s.wait(4); await drag(s, x, 540, 26); await s.wait(44) }
        s.hide()
      },
    },
    {
      name: 'jelly', url: 'jelly-slider', dur: 240,
      async run(s) {
        s.panel('stage', around(420, 200), { r: 12 })
        s.rec = true; s.park(720, 610); await s.wait(34)
        await s.movePt(674, 534, 24); await s.wait(4)
        await s.page.mouse.down(); await s.wait(4); await s.movePt(850, 534, 40); await s.wait(10); await s.movePt(760, 534, 30); await s.page.mouse.up(); await s.wait(20); s.hide()
      },
    },
    {
      name: 'bars', url: 'overview-bars', dur: 240,
      async run(s) {
        s.panel('stage', around(430, 340), { r: 12 })
        s.rec = true; s.park(640, 640); await s.wait(34)
        for (const t of [0.1, 0.45, 0.8]) { await s.movePt(622 + 308 * t, 590, 28); await s.wait(22) }
        s.hide()
      },
    },
  ],
}
