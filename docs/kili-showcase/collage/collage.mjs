// Kili component moodboard for the case study: real components captured from the demo (parts/, by grab.mjs,
// extras.mjs, date.mjs and btns.mjs), laid out as dark tiles on a transparent canvas. node collage.mjs <out.png>
import { chromium } from 'playwright-core';
const img = (n, extra = '') => `<img src="parts/${n}.png" ${extra}>`;
const row = (...xs) => `<div class="row">${xs.join('')}</div>`;
const tiles = [
  ['hearts', 'span 7', row(img('heartbeat-indicator--2'), img('heartbeat-indicator--1'), img('heartbeat-indicator--0'))],
  ['kpi', 'span 5', row(img('kpi-tile--2'), img('kpi-tile--3'))],
  ['bars', 'span 7', img('stacked-bar-chart--1')],
  ['select', 'span 2', img('x-select-open')],
  ['date', 'span 3', img('x-date-open')],
  ['needs', 'span 4', img('needs-attention-panel--0')],
  ['atoms', 'span 3', `<div class="col">${row(...[0, 1, 3, 4].map((i) => img('y-btn-' + i)))}${row(...[0, 1, 2, 3, 4].map((i) => img('y-ibtn-' + i)), img('switch--3'), img('switch--2'))}${row(img('tabs--5'), img('range-filter--0'))}${row(...[22, 23, 25, 26, 21].map((i) => img('badge--' + i)))}</div>`],
  ['surface', 'span 3', img('surface-card--1')],
  ['strip', 'span 2', img('kpi-small-strip--12')],
  ['trend', 'span 6', img('x-trend')],
  ['campaign', 'span 3', img('campaign-card--0')],
  ['cost', 'span 3', img('cost-breakdown--1')],
];
const html = `<!doctype html><html><head><style>
*{box-sizing:border-box;margin:0} html,body{background:transparent}
#c{width:1600px;padding:32px;display:grid;grid-template-columns:repeat(12,1fr);gap:20px}
.t{background:#000;border:1px solid #1f1f22;border-radius:18px;padding:24px;display:flex;align-items:center;justify-content:center;min-width:0;overflow:hidden}
.row{display:flex;gap:12px;align-items:center;justify-content:center;flex-wrap:wrap}
.col{display:flex;flex-direction:column;gap:18px;align-items:center}
img{display:block;max-width:100%;height:auto}
</style></head><body><div id="c">${tiles.map(([n, s, h]) => `<div class="t" style="grid-column:${s}">${h}</div>`).join('')}</div>
<script>
// parts are 2x captures: show them at 1x
Promise.all([...document.images].map((i) => i.decode().then(() => { i.style.width = i.naturalWidth / 2 + 'px'; }))).then(() => document.title = 'ready');
</script></body></html>`;
const b = await chromium.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const p = await b.newPage({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: 2 });
const fs = await import('fs'); fs.writeFileSync('collage.html', html);
await p.goto('file://' + process.cwd() + '/collage.html'); await p.waitForFunction(() => document.title === 'ready');
await p.locator('#c').screenshot({ path: process.argv[2], omitBackground: true });
console.log(await p.evaluate(() => [document.getElementById('c').offsetWidth, document.getElementById('c').offsetHeight]));
await b.close();
