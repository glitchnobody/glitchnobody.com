// Kili IA cards for the case study: the Advertiser and Developer MVP maps (from the demo's /design/ia) drawn as a
// node tree in the style of the Hexa ia-flow diagram, in Kili's light and dark tokens on a transparent canvas. Rendered in Chrome at 2x.
// Icons: Iconify's hugeicons set (the site's icon set), fetched from the Iconify API at build time.
// usage (from a folder with playwright-core installed): node ia.mjs <outDir>
// then: cwebp -q 90 -exact <outDir>/<file>.png -o public/work/kili/<file>.webp for each of the four files
import { chromium } from 'playwright-core';
import fs from 'fs';

const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
const icons = {};
const icon = (n) => icons[n];

// Kili tokens per theme (design system, light and [data-theme=dark]). The canvas is transparent so the case-study
// box shows through; box is that box's colour on the site (--fg at 6% over --bg), used where a node must hide a line.
const THEMES = {
  light: { T: { box: '#e0e0e0', surface: '#ffffff', border: '#e4e7ec', text: '#101828', text2: '#344054', text3: '#475467', brand: '#16a34a' },
    C: { green: '#16a34a', blue: '#165dfa', purple: '#6d5ce0', amber: '#c9930b', pink: '#e81975', cyan: '#0096ba' } },
  dark: { T: { box: '#202020', surface: '#0f0f11', border: '#27272a', text: '#fafafa', text2: '#e4e4e7', text3: '#d4d4d8', brand: '#16a34a' },
    C: { green: '#22c55e', blue: '#5ba4ff', purple: '#a79cf0', amber: '#e0c355', pink: '#fe68b6', cyan: '#13defd' } },
};

// [section, colour, icon, [[screen, icon, [[group, leaves[]]]]]]
const maps = {
  advertiser: ['Advertiser', 'megaphone-01', [
    ['Home', 'green', 'home-01', [
      ['Overview', 'dashboard-square-01', [['KPI strip', ['Spend', 'Impressions', 'Clicks', 'CPC', 'CPM', 'CTR']], ['Needs attention', ['Draft campaigns', 'Budget exhausting', 'Rejected ads']], ['Spend over time', ['Daily spend trend', 'Per-campaign toggle']], ['Create campaign CTA', []]]],
    ]],
    ['Campaigns', 'blue', 'sent', [
      ['Campaign list', 'left-to-right-list-bullet', [['Campaign table', ['Name', 'Status', 'Budget', 'Spend', 'Impressions', 'Clicks', 'CPC', 'CPM', 'CTR']], ['Filters', ['Status', 'Date range', 'Objective']], ['Row actions', ['Pause', 'Resume', 'Duplicate', 'Archive']], ['Empty state', []]]],
      ['Create campaign', 'add-square', [['1 · Ad content', ['Title', 'Heading', 'Body text', 'CTA link']], ['2 · Budget & dates', ['Total budget', 'Start date', 'End date']], ['3 · Review', ['Summary', 'Launch']]]],
      ['Campaign detail', 'file-01', [['KPI strip', []], ['Spend over time', []], ['Editable fields', ['Ad content', 'Budget & dates']], ['Actions', ['Pause', 'Archive']]]],
    ]],
    ['Tracking', 'purple', 'target-02', [
      ['Events tracking', 'activity-01', [['KPI strip', ['Page visits', 'Conversions']], ['Charts', ['Conversions over time', 'Page visits over time']], ['Events feed', []], ['Empty state', ['Set up your pixel']]]],
      ['Pixel setup', 'code', [['Install snippet', []], ['Verify installation', []]]],
    ]],
    ['Billing', 'amber', 'credit-card', [
      ['Billing', 'invoice-01', [['Payment method', []], ['Current balance', []], ['Invoices', []]]],
    ]],
    ['Account', 'pink', 'settings-01', [
      ['Settings', 'user-settings-01', [['Account info', ['Name', 'Email', 'Company']], ['Notifications', ['Budget exhausting', 'Ad rejected']]]],
    ]],
  ]],
  developer: ['Developer', 'source-code', [
    ['Home', 'green', 'home-01', [
      ['Overview', 'dashboard-square-01', [['KPI strip', ['Revenue', 'Impressions', 'eCPM']], ['Needs attention', ['Integration errors', 'Missing payout method']], ['Revenue over time', ['Daily revenue trend']]]],
    ]],
    ['Surfaces', 'cyan', 'layers-01', [
      ['Surfaces', 'key-01', [['API keys list', ['Copy', 'Delete']], ['Create API key', ['Placement style', 'Frequency cap']], ['Placement style', ['Above response', 'Below response', 'Inline', 'During generation']], ['Install snippet', []]]],
    ]],
    ['Monetization', 'amber', 'wallet-01', [
      ['Earnings', 'money-01', [['Payout method', []], ['Payout history', ['Date', 'Amount', 'Status']]]],
    ]],
    ['Account', 'pink', 'settings-01', [
      ['Settings', 'user-settings-01', [['Account info', ['Name', 'Email', 'Company']], ['Notifications', ['Integration errors', 'Missing payout method']]]],
    ]],
  ]],
};

const names = [...new Set(JSON.stringify(maps).match(/"[a-z0-9]+(?:-[a-z0-9]+)*"/g).map((q) => q.slice(1, -1)))];
await Promise.all(names.map(async (n) => { const r = await fetch(`https://api.iconify.design/hugeicons/${n}.svg`); if (r.ok) icons[n] = await r.text(); }));

const page = ([root, rootIcon, sections], T, C) => `<!doctype html><html><head>
<link href="https://api.fontshare.com/v2/css?f[]=satoshi@500,700&display=block" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;500&display=block" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
body{background:transparent}
#c{position:relative;font:500 14px/1 'Work Sans',sans-serif;color:${T.text}}
.n{position:absolute;display:flex;align-items:center;gap:8px;white-space:nowrap;height:32px;padding:0 12px;border-radius:8px;background:${T.surface};border:1.6px solid ${T.border}}
.n svg{width:18px;height:18px;flex:none}
.root{height:40px;padding:0 18px;border-radius:20px;background:${T.brand};border-color:${T.brand};font:700 16px 'Satoshi',sans-serif;color:#fff}
.sec{height:38px;padding:0 16px;border-radius:19px;font:700 16px 'Satoshi',sans-serif}
.scr{font-weight:500;color:${T.text}}
.grp{height:28px;border-radius:14px;color:${T.text2}}
.leaf{height:28px;padding:0 10px;color:${T.text3};font-weight:400}
svg#w{position:absolute;inset:0;overflow:visible}
</style></head><body><div id="c"><svg id="w"></svg></div>
<script>
const data = ${JSON.stringify({ root, rootIcon: icon(rootIcon), sections: sections.map(([s, col, ic, scr]) => [s, C[col], icon(ic), scr.map(([n, i, g]) => [n, icon(i), g])]) })};
const c = document.getElementById('c'), w = document.getElementById('w');
const ROW = 37, GAP = 56, CHAIN = 30, MAXW = 1600, PAD = 40;
const el = (cls, html, col) => { const d = document.createElement('div'); d.className = 'n ' + cls; d.innerHTML = html; if (col) d.style.setProperty('--c', col); c.appendChild(d); return d; };
const mix = (hex, pct) => 'color-mix(in srgb, ' + hex + ' ' + pct + '%, ${T.surface})';
// build nodes, then measure, then place
const rootN = el('root', data.rootIcon.replace('<svg', '<svg style="color:#fff"') + data.root);
const S = data.sections.map(([s, col, ic, screens]) => {
  const n = el('sec', ic.replace('<svg', '<svg style="color:' + col + '"') + s);
  // pills are solid (branch colour mixed into the surface), so they read on the box and over lines in both themes
  n.style.background = mix(col, 16); n.style.borderColor = mix(col, 50); n.style.color = col;
  return { n, col, screens: screens.map(([sn, si, groups]) => ({
    n: el('scr', si.replace('<svg', '<svg style="color:' + col + '"') + sn),
    groups: groups.map(([g, leaves]) => { const gn = el('grp', g); gn.style.background = mix(col, 7); gn.style.borderColor = mix(col, 55); return { n: gn, leaves: leaves.map((l) => el('leaf', l)) }; }),
  })) };
});
const wd = (n) => n.getBoundingClientRect().width;
const all = (f) => S.flatMap((s) => f(s));
const x1 = PAD + wd(rootN) + GAP;
const x2 = x1 + Math.max(...S.map((s) => wd(s.n))) + GAP;
const x3 = x2 + Math.max(...all((s) => s.screens.map((k) => wd(k.n)))) + GAP;
const x4 = x3 + Math.max(...all((s) => s.screens.flatMap((k) => k.groups.map((g) => wd(g.n))))) + GAP;
const put = (n, x, yc) => { n.style.left = x + 'px'; n.style.top = yc - n.offsetHeight / 2 + 'px'; return { l: x, r: x + wd(n), y: yc }; };
const links = []; // [from {r,y}, to {l,y}, colour]
let y = PAD + 16, right = 0;
for (const s of S) {
  const sy0 = y;
  for (const k of s.screens) {
    const ky0 = y;
    for (const g of k.groups) {
      g.p = put(g.n, x3, y);
      // leaves chain to the right, wrapping onto a new row (branched from the group) past MAXW
      let x = x4, prev = g.p;
      for (const l of g.leaves) {
        if (x + wd(l) > MAXW - PAD && x > x4) { y += ROW; x = x4; prev = g.p; }
        const p = put(l, x, y); links.push([prev, p, s.col]); prev = p; x = p.r + CHAIN; right = Math.max(right, p.r);
      }
      y += ROW;
    }
    k.p = put(k.n, x2, (ky0 + y - ROW) / 2);
    k.groups.forEach((g) => links.push([k.p, g.p, s.col]));
    y += 8;
  }
  s.p = put(s.n, x1, (sy0 + y - ROW - 8) / 2);
  s.screens.forEach((k) => links.push([s.p, k.p, s.col]));
  y += 14;
}
const H = y - 14 - 8 - ROW + 16 + PAD;
const rp = put(rootN, PAD, (PAD + 16 + y - 14 - 8 - ROW) / 2);
S.forEach((s) => links.push([rp, s.p, s.col]));
const W = Math.max(right, ...all((s) => s.screens.flatMap((k) => k.groups.map((g) => g.p.r)))) + PAD;
c.style.width = W + 'px'; c.style.height = H + 'px';
w.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
const ports = new Map();
// port sits just outside the node's right edge; the root's port is brand green, not its last branch's colour
w.innerHTML = links.map(([a, b, col]) => { const x = a.r + 5, m = (x + b.l) / 2; if (!ports.has(x + ',' + a.y)) ports.set(x + ',' + a.y, a === rp ? '${C.green}' : col);
  return '<path d="M' + x + ' ' + a.y + 'C' + m + ' ' + a.y + ' ' + m + ' ' + b.y + ' ' + b.l + ' ' + b.y + '" fill="none" stroke="' + col + '" stroke-width="2" stroke-opacity="0.7"/>'; }).join('')
  + [...ports].map(([k, col]) => { const [x, yy] = k.split(','); return '<circle cx="' + x + '" cy="' + yy + '" r="4.5" fill="${T.box}" stroke="' + col + '" stroke-width="2"/>'; }).join('');
c.appendChild(w); // ports above nodes' edges
document.title = 'ready';
</script></body></html>`;

const browser = await chromium.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
for (const [name, map] of Object.entries(maps)) for (const [theme, { T, C }] of Object.entries(THEMES)) {
  const file = `ia-${name}${theme === 'dark' ? '-dark' : ''}`;
  const p = await browser.newPage({ viewport: { width: 2400, height: 1600 }, deviceScaleFactor: 2 });
  await p.setContent(page(map, T, C).replace('<script>', '<script>addEventListener("load",()=>document.fonts.ready.then(()=>{').replace('</script></body>', '}))</script></body>'), { waitUntil: 'networkidle' });
  await p.waitForFunction(() => document.title === 'ready');
  await p.locator('#c').screenshot({ path: `${out}/${file}.png`, omitBackground: true });
  console.log(file, await p.evaluate(() => [document.getElementById('c').offsetWidth, document.getElementById('c').offsetHeight]));
}
await browser.close();
