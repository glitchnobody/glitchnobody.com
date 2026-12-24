// Draws the case-study diagrams for Scribble and Buidlerstribe, each in light and dark on a transparent canvas.
// usage, from the repo root: node docs/scribble-showcase/diagrams.mjs
import fs from 'fs'

const THEMES = {
  '': { card: '#ffffff', line: '#d4d4d8', text: '#18181b', mut: '#52525b', lime: '#4d7c0f', limeBg: '#cbf36c', pur: '#8b2fc9', purBg: '#f3e2ff', blue: '#0059e6', blueBg: '#dbe8ff', pink: '#db2777', pinkBg: '#fce0ee', green: '#15803d', amber: '#b45309', arrow: '#71717a', onLime: '#18181b' },
  '-dark': { card: '#0c0c0c', line: '#2c2c2f', text: '#f4f4f5', mut: '#a1a1aa', lime: '#cbf36c', limeBg: '#cbf36c', pur: '#ce77ff', purBg: '#2a0b3d', blue: '#6ea3ff', blueBg: '#0a1f45', pink: '#f472b6', pinkBg: '#3d0b24', green: '#4ade80', amber: '#fbbf24', arrow: '#8b8b93', onLime: '#18181b' },
}
const esc = (s) => s.replace(/&/g, '&amp;')
const wrap = (s, n) => s.split(' ').reduce((l, w) => ((l.at(-1) + ' ' + w).trim().length <= n ? (l[l.length - 1] = (l.at(-1) + ' ' + w).trim()) : l.push(w), l), [''])
const text = (x, y, s, size, fill, { w = 400, a = 'start', n = 999, lh = 1.4 } = {}) => wrap(s, n).map((l, i) => `<text x="${x}" y="${y + i * size * lh}" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="${a}">${esc(l)}</text>`).join('')
const rect = (x, y, w, h, r, fill, stroke = 'none', extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2" ${extra}/>`
const arrow = (d, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#a)"/>`
const svg = (w, h, t, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="Inter, ui-sans-serif, system-ui, -apple-system, sans-serif"><defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L9 5L1 9" fill="none" stroke="${t.arrow}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>${body}</svg>\n`

function workflow(t) {
  const step = (x, y, n, h, s, bg, fg) => rect(x, y, 380, 190, 16, t.card, t.line) + `<circle cx="${x + 42}" cy="${y + 44}" r="18" fill="${bg}"/>` + text(x + 42, y + 51, String(n), 19, fg, { w: 700, a: 'middle' }) + text(x + 72, y + 52, h, 25, t.text, { w: 600 }) + text(x + 26, y + 104, s, 20, t.mut, { n: 34 })
  const lane = (x, y, w, name, c) => rect(x, y, w, 270, 24, 'none', c, 'stroke-dasharray="7 8" stroke-opacity=".7"') + text(x + 26, y + 38, name, 20, c, { w: 600 })
  return svg(1600, 740, t,
    lane(50, 40, 1500, 'Business dashboard', t.blue) + lane(550, 430, 1000, 'Creator app', t.pur) + lane(50, 430, 440, 'AI assistants', t.lime)
    + step(80, 96, 1, 'Audit', 'Find the queries where AI recommends someone else.', t.blueBg, t.blue) + step(610, 96, 2, 'Create', 'Generate citation-ready pages that close the gap.', t.blueBg, t.blue) + step(1140, 96, 3, 'Post a bounty', 'Turn the biggest gaps into bounties for creators.', t.blueBg, t.blue)
    + step(1140, 486, 4, 'Pick it up', 'Creators choose a bounty and write for its query.', t.purBg, t.pur) + step(610, 486, 5, 'Submit a link', 'Paste the post from any social platform.', t.purBg, t.pur) + step(80, 486, 6, 'Cite the work', 'The answer now names the brand and links the post.', t.limeBg, t.onLime)
    + arrow('M462 191H606', t.arrow) + arrow('M992 191H1136', t.arrow) + arrow('M1330 288V482', t.arrow) + arrow('M1138 581H994', t.arrow) + arrow('M608 581H464', t.arrow) + arrow('M270 484V290', t.arrow)
    + rect(120, 350, 300, 44, 22, t.limeBg) + text(270, 379, 'Business pays per citation', 19, t.onLime, { w: 600, a: 'middle' }))
}

function research(t) {
  const row = (y, who, a, b) => a.map(([want, get], i) => {
    const yy = y + i * 150
    return rect(420, yy, 560, 118, 14, t.card, t.line) + text(446, yy + 48, want, 21, t.text, { n: 48 }) + arrow(`M982 ${yy + 59}H1066`, t.arrow) + rect(1070, yy, 450, 118, 14, 'none', t.pur, 'stroke-dasharray="8 7"') + text(1096, yy + 48, get, 21, t.text, { n: 38 }) + arrow(`M${340} ${y + 59}C380 ${y + 59} 370 ${yy + 59} 416 ${yy + 59}`, t.arrow)
  }).join('') + rect(80, y + 26, 260, 66, 33, b[0]) + text(210, y + 67, who, 23, b[1], { w: 600, a: 'middle' })
  return svg(1600, 650, t, text(80, 78, 'Who buys', 20, t.mut) + text(420, 78, 'What they want', 20, t.mut) + text(1070, 78, 'What they do next', 20, t.mut)
    + row(116, 'Search optimizers', [['Visibility and sources in detail, then content, creators and ads inside search.', 'Start on their own and expand as the results prove out.']], [t.limeBg, t.onLime])
    + row(326, 'Brand managers', [['Everything above, but they want to see improvement fast.', 'Take a custom plan and use the product to track progress.'], ['One place for separate marketing lines, with AI channels that perform.', 'Use Scribble to run campaigns through creators.']], [t.purBg, t.pur]))
}

function results(t) {
  const y = (v) => 560 - v * 17, x0 = 170, x1 = 1130
  return svg(1600, 660, t, [0, 10, 20].map((v) => `<path d="M110 ${y(v)}H1200" stroke="${t.line}" stroke-width="1.5"/>` + text(92, y(v) + 7, `${v}%`, 20, t.mut, { a: 'end' })).join('')
    + `<path d="M${x0} ${y(1)}L${x1} ${y(25)}V${y(0)}H${x0}Z" fill="${t.limeBg}" fill-opacity=".22"/><path d="M${x0} ${y(1)}L${x1} ${y(25)}" stroke="${t.lime}" stroke-width="5" stroke-linecap="round"/><circle cx="${x0}" cy="${y(1)}" r="10" fill="${t.lime}"/><circle cx="${x1}" cy="${y(25)}" r="10" fill="${t.lime}"/>`
    + text(x0, y(1) - 28, '1%', 34, t.text, { w: 700, a: 'middle' }) + text(x1, y(25) - 28, '25%', 48, t.text, { w: 700, a: 'middle' }) + text(x0, 610, 'Start', 20, t.mut, { a: 'middle' }) + text(x1, 610, 'Month 3', 20, t.mut, { a: 'middle' })
    + [['24', 'priority queries'], ['162', 'creators'], ['3', 'months']].map(([n, l], i) => rect(1270, 110 + i * 160, 270, 132, 16, t.card, t.line) + text(1298, 170 + i * 160, n, 42, t.text, { w: 700 }) + text(1298, 210 + i * 160, l, 20, t.mut)).join(''))
}

function personas(t) {
  const P = [['Business', 'Wants to be in the answer', [t.blueBg, t.blue], ['Audits where AI leaves the brand out', 'Creates content to close the gap', 'Posts bounties and pays per citation']], ['Creator', 'Wants to be paid for good work', [t.purBg, t.pur], ['Browses the open bounties', 'Submits posts from any platform', 'Tracks what has been paid']], ['Admin', 'Keeps both sides moving', [t.limeBg, t.onLime], ['Works across businesses and creators', 'Uses the same product in another way', 'Needs the whole picture, not one side']]]
  return svg(1600, 660, t, P.map(([n, s, [bg, fg], l], i) => { const x = 60 + i * 505; return rect(x, 60, 470, 540, 22, t.card, t.line) + rect(x + 36, 98, 92, 92, 24, bg) + `<circle cx="${x + 82}" cy="132" r="14" fill="${fg}"/><path d="M${x + 56} 174a26 22 0 0 1 52 0z" fill="${fg}"/>` + text(x + 36, 246, n, 34, t.text, { w: 700 }) + text(x + 36, 284, s, 22, t.mut) + `<path d="M${x + 36} 320H${x + 434}" stroke="${t.line}" stroke-width="2"/>` + l.map((r, k) => `<circle cx="${x + 44}" cy="${371 + k * 74}" r="6" fill="${bg}" stroke="${fg}" stroke-width="2"/>` + text(x + 66, 378 + k * 74, r, 21, t.text, { n: 34 })).join('') }).join(''))
}

function buidlIa(t) {
  const tree = [['Startup', t.pink, [['Feed', ['Filter by type', 'Stats', 'Summary']], ['Profile', ['Updates', 'Metrics', 'Asks', 'Team']]]], ['Ecosystem', t.blue, [['Programs', ['Demo days', 'Apply']], ['Credits', ['Claim']], ['Tribe', ['Mentors', 'Request-to-Connect']], ['Requests for builders', ['Browse']]]], ['Dashboards', t.green, [['Investors', ['Top startups', 'Updates', 'Chains']], ['Program managers', ['Applicants', 'Asks', 'Credits', 'Mentors']]]], ['Account', t.amber, [['Join Tribe', ['Mentor', 'Investor', 'Contributor']]]]]
  const H = 74, top = 48, w = (s, k = 11.2, p = 44) => Math.round(s.length * k + p)
  let n = 0, out = '', links = ''
  const node = (x, y, s, c, strong) => rect(x, y - 24, w(s), 48, 12, strong ? c : t.card, strong ? 'none' : t.line) + text(x + 22, y + 7, s, 20, strong ? t.card : t.text, { w: strong ? 700 : 500 })
  const link = (x0, y0, x1, y1, c) => `<path d="M${x0} ${y0}C${(x0 + x1) / 2} ${y0} ${(x0 + x1) / 2} ${y1} ${x1} ${y1}" fill="none" stroke="${c}" stroke-width="2" stroke-opacity=".7"/>`
  const rootY = top + (8 * H) / 2, groups = []
  for (const [g, c, pages] of tree) {
    const y0 = top + n * H, gy = y0 + ((pages.length - 1) * H) / 2; groups.push([gy, c])
    out += node(290, gy, g, c, 1)
    for (const [p, items] of pages) {
      const y = top + n++ * H; links += link(290 + w(g), gy, 540, y, c); out += node(540, y, p, c)
      let x = 850; links += `<path d="M${540 + w(p)} ${y}H${850}" stroke="${c}" stroke-width="2" stroke-opacity=".7"/>`
      items.forEach((it, i) => { if (i) links += `<path d="M${x - 16} ${y}H${x}" stroke="${c}" stroke-width="2" stroke-opacity=".7"/>`; const ww = Math.round(it.length * 9.6 + 36); out += rect(x, y - 20, ww, 40, 20, t.card, t.line) + text(x + 18, y + 6, it, 17, t.mut); x += ww + 16 })
    }
  }
  groups.forEach(([y, c]) => (links += link(40 + w('Buidl.so', 13), rootY, 290, y, c)))
  out += rect(40, rootY - 32, w('Buidl.so', 13), 64, 14, '#db2777') + text(62, rootY + 8, 'Buidl.so', 24, '#fff', { w: 700 })
  return svg(1520, 690, t, links + out)
}

for (const [dir, name, draw] of [['scribble', 'workflow', workflow], ['scribble', 'research', research], ['scribble', 'results', results], ['scribble', 'personas', personas], ['buidlerstribe', 'ia', buidlIa]])
  for (const [k, t] of Object.entries(THEMES)) { fs.mkdirSync(`public/work/${dir}`, { recursive: true }); fs.writeFileSync(`public/work/${dir}/${name}${k}.svg`, draw(t)) }
