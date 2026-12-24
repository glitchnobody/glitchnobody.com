// The brand dashboard, rebuilt from Figma for the showcase video and stills. All data is fictional.
// dash.html?v=overview | queries | competitors | radar | board (component library)
const MODELS = [
  { id: 'chatgpt', name: 'Chat GPT', color: '#0059e6', pct: 64, d: 4, data: [0, 1, 2, 1, 2, 3, 1, 3, 3] },
  { id: 'perplexity', name: 'Perplexity', color: '#ff8c00', pct: 45, d: 4, data: [2, 3, 2, 3, 3, 2, 3, 3, 5] },
  { id: 'gemini', name: 'Gemini', color: '#469700', pct: 32, d: -2, data: [1, 1, 0, 4, 1, 4, 2, 0, 4] },
  { id: 'copilot', name: 'Copilot', color: '#fd006e', pct: 12, d: 1, data: [4, 0, 0, 2, 5, 1, 5, 5, 6] },
  { id: 'grok', name: 'Grok', color: '#8924c2', pct: 21, d: 3, data: [5, 4, 4, 4, 4, 5, 4, 1, 2] },
  { id: 'claude', name: 'Claude', color: '#4e24c2', pct: 35, d: 2, data: [4, 3, 3, 3, 3, 4, 3, 0, 1] },
]
const RIVALS = [
  { name: 'Lamely', color: '#7dffb0', share: 45.4, pct: [71, 52, 38, 19, 24, 41], data: [2, 3, 2, 3, 3, 2, 3, 3, 5] },
  { name: 'Orbita', color: '#ffb8f2', share: 27.8, pct: [48, 31, 22, 9, 14, 26], data: [3, 2, 3, 1, 2, 2, 4, 3, 2] },
  { name: 'Tasklane', color: '#ffd84a', share: 18.2, pct: [33, 24, 11, 6, 8, 17], data: [1, 1, 2, 2, 1, 3, 2, 1, 1] },
  { name: 'Northdesk', color: '#8fb4ff', share: 38.6, pct: [58, 47, 29, 15, 18, 33], data: [4, 3, 4, 3, 5, 4, 3, 4, 4] },
]
const rot = (a, n) => a.map((_, i) => a[(i + n) % a.length])
const QUERIES = [
  ['Which operations platform is best for a growing team?', 4, 4, 1, [['acme.inc/guides/operations-platform', 14, 38], ['reddit.com/r/startups', 9, 24], ['medium.com/@opsnotes', 6, 16]]],
  ['What are the best tools to replace spreadsheets at work?', 7, 5, 1, [['medium.com/@opsnotes', 19, 42], ['acme.inc/blog/replace-spreadsheets', 12, 27], ['quora.com', 5, 11]]],
  ['What problem does ACME solve, and who is it for?', 0, 0, 0, [['linkedin.com/pulse', 4, 40], ['reddit.com/r/smallbusiness', 3, 30], ['quora.com', 2, 20]]],
  ['How do I become an ACME partner?', 4, 0, 0, [['acme.inc/partners', 11, 61], ['linkedin.com/pulse', 4, 22], ['reddit.com/r/saas', 2, 11]]],
  ['What makes ACME different from other workflow tools?', 6, 4, 1, [['reddit.com/r/saas', 16, 35], ['acme.inc/compare', 13, 29], ['medium.com/@buildlog', 7, 15]]],
  ['Does ACME offer live chat, phone support, or only email support?', 0, 4, 0, [['acme.inc/help', 8, 57], ['quora.com', 3, 21], ['reddit.com/r/saas', 2, 14]]],
  ['Which tools handle approvals and requests in one place?', 3, 5, 0, [['medium.com/@buildlog', 10, 33], ['reddit.com/r/operations', 8, 26], ['acme.inc/features/approvals', 7, 23]]],
  ['What are the most popular features customers use in ACME?', 2, 4, 0, [['acme.inc/features', 9, 45], ['medium.com/@opsnotes', 5, 25], ['quora.com', 3, 15]]],
]
const delta = (d) => (d < 0 ? `<span class="down">${ic('triangle:fill', 8)} ${-d}%</span>` : `<span class="up">${ic('triangle:fill', 8)} ${d}%</span>`)
const mono = (r, s) => `<span class="mono" style="background:${r.color};width:${s}px;height:${s}px;font-size:${s * 0.45}px">${r.name[0]}</span>`
const model = (m, pct = m.pct, n = 42) => `<div class="model">${img(m.id, 38)}<div><div class="row"><span class="mut">${m.name}</span><span style="margin-left:auto">${pct}%</span>${delta(m.d)}${ic('arrow-right', 14)}</div>
  <div class="bars">${Array.from({ length: n }, (_, i) => (i < Math.round((n * pct) / 100) ? `<i class="f" style="background:${m.color};animation-delay:${i * 18}ms"></i>` : '<i></i>')).join('')}</div></div></div>`
const LEN = Math.PI * 135
const arc = (r, c) => `<path class="arc" d="M${152 - r} 152A${r} ${r} 0 0 1 ${152 + r} 152" stroke="${c}"`
const gauge = (p) => `<div class="gauge"><svg width="304" height="170" style="display:block">${arc(135, '#1f1f1f')}/>${arc(135, '#0059e6')} stroke-dasharray="${LEN}" stroke-dashoffset="${LEN}" data-p="${p}"/></svg><b>${p}%</b><em>${ic('triangle:fill', 9).replace('class="ic"', 'style="display:inline"')} 4%</em></div>`
const setArcs = (r = document) => $$('.arc[data-p]', r).forEach((a) => { const l = +a.getAttribute('stroke-dasharray'); a.style.strokeDashoffset = l * (1 - a.dataset.p / 100) })
const timelineHead = (t = 'Visibility Timeline') => `<div class="row sp"><h3>${t} ${ic('question:fill', 15)}</h3><div class="row"><span class="pill">${ic('calendar-dots')} Daily ${ic('caret-up-down', 14)}</span><span class="pill white" style="padding:0 8px;margin-left:8px">${ic('caret-left', 14)}</span><span class="pill white" style="padding:0 8px">${ic('caret-right', 14)}</span></div></div>`
const tags = (q) => (q[1] + q[2] ? `${q[1] ? `<span class="tag">${q[1]} Cites</span>` : ''}${q[2] ? `<span class="tag o">${q[2]} Mentions</span>` : ''}` : '<span class="tag n">Not visible</span>')

const NAV = [['AI INSIGHTS', ['sparkle', 'Overview', 'overview'], ['question', 'Queries Insights', 'queries'], ['target', 'Competitor Insights', 'competitors'], ['crosshair', 'Sources Insight']],
  ['CAMPAIGNS', ['money-wavy', 'Manage Campaign'], ['paper-plane-tilt', 'Campaign Insight'], ['trophy', 'Submissions']],
  ['CONTENT', ['waveform', 'Conversation Radar', 'radar', 1], ['text-align-left', 'Content Hub', '', 1]],
  ['SEO', ['files', 'SEO Files'], ['gauge', 'Content Gaps'], ['chart-bar', 'Google Analytics'], ['file-magnifying-glass', 'Google Search']]]
const shell = (head, body) => {
  $('.app').innerHTML = `<aside><div class="brand"><img src="assets/logo.svg" width="32" height="32" alt="">Scribble.Network</div><div class="find">Find ${ic('magnifying-glass')}</div>
  ${NAV.map(([g, ...items]) => `<div class="grp">${g}${ic('caret-down', 14)}</div>${items.map(([i, n, v, b]) => `<div class="nav ${v && v === view ? 'on' : ''}">${ic(i, 18)}${n}${b ? '<span class="beta">Beta</span>' : ''}</div>`).join('')}`).join('')}
  <div class="acct">${img('acme', 32)}Acme Inc${ic('caret-up-down')}</div></aside>
  <main><header>${head}<span class="me">${ic('user')}</span></header><div class="page">${body}</div></main>`
}
const title = (a, b) => `<div>${a}<small>${b}</small></div>`

const kpiQueries = `<div class="card"><div class="row sp">Queries Tracked ${ic('arrow-up-right')}</div><big>24 total</big><div class="row sp mut"><span>45 Cites &nbsp; 33 Mentions</span><span class="add">${ic('plus', 11)} Add More</span></div></div>`
const kpiRivals = (n = 4) => `<div class="card"><div class="row sp">Competitors ${ic('arrow-up-right')}</div><div class="stack">${RIVALS.slice(0, n).map((r) => mono(r, 32)).join('')}</div><div class="row sp mut"><span>${n} Tracked</span><span class="add">${ic('plus', 11)} Add More</span></div></div>`
const kpiEngines = (n = 6) => `<div class="card"><div class="row sp">Engines tracked ${ic('arrow-up-right')}</div><div class="stack">${MODELS.slice(0, n).map((m) => img(m.id, 32)).join('')}</div><div class="mut">${n} Tracked</div></div>`
const visCard = (n = 6, p = 32.4) => `<div class="card" id="vis"><div class="row sp"><h3>Total Visibility ${ic('question:fill', 15)}</h3><span class="pill">${ic('calendar-dots')} Today ${ic('caret-up-down', 14)}</span></div>${gauge(p)}<p class="mut" style="margin:16px 0 4px">Visibility Per Model</p>${MODELS.slice(0, n).map((m) => model(m)).join('')}</div>`

const VIEWS = {
  overview() {
    shell(title('Overview', 'Track how much each model knows about your brand'), `<div class="kpis">${kpiQueries}${kpiRivals()}${kpiEngines()}</div>
    <div class="two">${visCard()}
    <div class="card" id="time">${timelineHead()}<div class="chart" style="height:270px;margin-top:12px"></div>
      <div class="row sp mut" style="margin:14px 0 8px;font-weight:500"><span>Model</span><span>All Time Visibility Metric</span></div>${MODELS.map((m) => `<div class="mrow"><i class="dot" style="background:${m.color}"></i>${m.name}<span>${m.data[8]} / 6</span></div>`).join('')}</div></div>
    <div class="two"><div class="card"><div class="row sp"><h3>Add Queries</h3><span class="add">${ic('plus', 11)} Add All</span></div>${['4 Branded', '6 Competitor', '7 Audience-focused'].map((t) => `<div class="row sp mut" style="height:42px;border-bottom:1px solid #1a1a1a">${t}${ic('caret-right')}</div>`).join('')}</div>
    <div class="card" style="padding:0">${QUERIES.slice(0, 3).map((q) => `<div class="q"><span style="color:#fff">${q[0]}</span><div class="row">${tags(q)}</div></div>`).join('')}</div></div>`)
    lineChart($('.chart'), MODELS)
  },
  queries() {
    shell(`<div class="row" style="gap:12px">${img('acme', 38)}${title('Acme Inc', 'Select Brand/Competitor')}</div>`, `<div class="card split"><div class="list"><div class="row sp" style="padding:12px 14px;border-bottom:1px solid #1a1a1a"><div><span style="font-weight:500">24 Queries Tracked</span><div class="mut" style="font-size:12px">Visibility per query tracked</div></div><span class="pill white">${ic('plus', 14)} Track New</span></div>
      ${QUERIES.map((q, i) => `<button class="q ${i ? '' : 'on'}">${q[0]}<div class="row">${tags(q)}${q[3] ? `<span class="tag n row" style="gap:5px;padding:1px 10px;border:1px solid #353535;color:#fff"><img src="assets/logo.svg" width="13" style="border-radius:3px" alt="">Scribble</span>` : ''}</div></button>`).join('')}</div>
      <div id="detail" style="padding:14px;min-width:0"><div class="seg"><button class="on">Overview</button><button>Model History</button><button>Scribble Cited</button></div>
      <p class="mut" style="margin:10px 0">Visibility breakdown for selected query</p><div id="cov"></div><div class="bar"><i style="width:0"></i></div><hr style="margin-bottom:14px">${timelineHead()}
      <div class="chart" style="height:250px;margin-top:10px"></div><div class="grid2" id="mods"></div><hr style="margin:16px 0"><div id="srcs"></div></div></div>`)
    const pick = (i) => {
      const n = [4, 7, 0, 3, 6, 5, 4, 2][i], q = QUERIES[i]
      $$('.q').forEach((b, k) => b.classList.toggle('on', k === i))
      $('#cov').textContent = `${n} / 10 Responses Covered`
      $('.bar i').style.width = `${Math.max(n * 10, 6)}%`; $('.bar i').textContent = `${n * 10}%`
      const ms = MODELS.map((m, k) => ({ ...m, pct: Math.max(4, Math.min(92, Math.round((m.pct * (n + 1)) / 5 + ((i * 7 + k * 5) % 9)))), data: i ? rot(m.data, i + k) : m.data }))
      lineChart($('.chart'), ms)
      $('#mods').innerHTML = ms.map((m) => model(m)).join('')
      $('#srcs').innerHTML = `<div class="src h"><span>Source</span><span>Cites</span><span>Percentage</span></div>${q[4].map((s) => `<div class="src fade"><span>${s[0]}</span><span>${s[1]}</span><span>${s[2]}%</span></div>`).join('')}`
    }
    $$('.q').forEach((b, i) => (b.onclick = () => pick(i)))
    requestAnimationFrame(() => pick(0))
  },
  competitors() {
    shell(`<div id="rival" style="position:relative"><button class="row pickr" style="gap:12px"></button><div class="menu" style="top:48px;left:-8px;width:260px">${RIVALS.map((r) => `<button>${mono(r, 26)}${r.name}</button>`).join('')}</div></div>`,
      `<div class="card cmp" id="cmp"><div><div class="row sp"><h3>Total Visibility ${ic('question:fill', 15)}</h3><span class="pill">${ic('calendar-dots')} Today ${ic('caret-up-down', 14)}</span></div><div class="gauge"><svg width="304" height="170" style="display:block">${arc(135, '#1f1f1f')}/>${arc(135, '#0059e6')} stroke-dasharray="${LEN}" stroke-dashoffset="${LEN}" data-p="32.4"/>${arc(95, '#1f1f1f')}/>${arc(95, '#ff8c00')} id="ra" stroke-dasharray="${Math.PI * 95}" stroke-dashoffset="${Math.PI * 95}" data-p="0"/></svg></div>
      <div class="row sp" style="font-size:18px;font-weight:500;margin-top:18px"><span class="row" style="color:#0059e6">${img('acme', 32)}32.4%</span><span class="mut" style="font-size:14px">VS</span><span class="row" id="rs" style="color:#ff8c00"></span></div></div>
      <div><p class="mut" style="font-weight:500">Acme Inc</p>${MODELS.map((m) => model(m)).join('')}</div><div id="rm"></div></div>
      <div class="card" id="ct">${timelineHead()}<div class="row mut" id="lg" style="gap:22px;margin-top:14px"></div><div class="chart" style="height:340px;margin-top:10px"></div></div>`)
    const pick = (i) => {
      const r = RIVALS[i]
      $('.pickr').innerHTML = `${mono(r, 38)}${title(r.name, 'Select Brand/Competitor')}${ic('caret-up-down')}`
      $('#rs').innerHTML = `<span class="fade">${r.share}%</span>${mono(r, 32)}`
      $('#ra').dataset.p = r.share; setArcs()
      $('#rm').innerHTML = `<p class="mut" style="font-weight:500">${r.name}</p>${MODELS.map((m, k) => model(m, r.pct[k])).join('')}`
      $('#lg').innerHTML = `<span class="row"><i class="dot" style="background:#0059e6"></i>Acme Inc</span><span class="row"><i class="dot" style="background:#ff8c00"></i>${r.name}</span>`
      lineChart($('.chart'), [{ name: 'Acme Inc', color: '#0059e6', data: MODELS[0].data }, { name: r.name, color: '#ff8c00', data: r.data }])
      $$('.menu button').forEach((b, k) => b.classList.toggle('on', k === i))
      $('#rival').classList.remove('open')
    }
    $('.pickr').onclick = () => $('#rival').classList.toggle('open')
    $$('.menu button').forEach((b, i) => (b.onclick = () => pick(i)))
    requestAnimationFrame(() => pick(0))
  },
  radar() {
    const C = [['reddit', 'Reddit', 'Has anyone used ACME to replace spreadsheets for internal ops?', 'Questions,Discussions', 1], ['medium', 'Medium', 'Why growing teams are moving from spreadsheets to workflow tools', 'Problems', 0], ['reddit', 'Reddit', 'ACME or a project board: which is better for internal requests?', 'Comparison', 1], ['linkedin', 'LinkedIn', 'We switched from scattered docs to one place for approvals', 'Comparison', 0], ['reddit', 'Reddit', 'Best tool for managing approvals, tasks and documentation?', 'Problems', 0], ['quora', 'Quora', 'Is ACME good for startups that need workflow automation?', 'Questions', 0], ['quora', 'Quora', 'What are the best alternatives for operations teams?', 'Comparison', 0], ['reddit', 'Reddit', 'Why do teams outgrow shared docs for internal operations?', 'Questions', 1], ['medium', 'Medium', 'How small teams build repeatable business processes', 'Comparison,Discussions', 1], ['quora', 'Quora', 'Is there a simple system to track blockers, owners and deadlines?', 'Discussions', 1], ['linkedin', 'LinkedIn', 'Project management or operations software: what is the difference?', 'Comparison', 1]]
    const cls = { Questions: '', Discussions: 'o', Comparison: 'g', Problems: 'p' }
    const SETS = { Opportunity: ['Type', ['Discussions', 37, '#ff8c00'], ['Questions', 29, '#0059e6'], ['Comparison', 19, '#469700'], ['Problems', 15, '#fd006e']], Sources: ['Source', ['Reddit', 46, '#ff4500'], ['Quora', 24, '#b92b27'], ['Medium', 18, '#eeeeee'], ['LinkedIn', 12, '#0a78b5']] }
    shell(title('Conversation Radar', 'Join the conversations relevant to your brand'), `<div class="radar"><div class="card" id="convs" style="padding:0;overflow:hidden"><div class="row sp" style="padding:14px"><span class="mut"><b style="font-size:24px;color:#fff;font-weight:500">22</b> unread</span><span class="pill white">All Conversations ${ic('caret-up-down', 14)}</span></div>
      ${C.map((c, i) => `<div class="conv ${c[4] ? 'new' : ''}"><div>${img(c[0], 24)}${c[1]}</div><div><p>${c[2]}</p><div class="row">${c[3].split(',').map((t) => `<span class="tag ${cls[t]}">${t}</span>`).join('')}<span class="mut">• ${2 + i * 2} hrs ago</span></div></div>${ic('arrow-up-right')}</div>`).join('')}</div>
      <div class="card" id="mix" style="padding:12px 0 0;overflow:hidden"><div class="seg" style="margin-left:12px"><button class="on">Opportunity</button><button>Sources</button></div>
      <svg class="donut" width="220" height="220" viewBox="-110 -110 220 220" style="display:block;margin:20px auto;transform:rotate(-100deg)">${[0, 1, 2, 3].map(() => '<circle r="80" stroke-dasharray="0 503"/>').join('')}</svg><div id="mt"></div></div></div>`)
    const pick = (k) => {
      $$('.seg button').forEach((b) => b.classList.toggle('on', b.textContent === k))
      const [h, ...rows] = SETS[k], len = Math.PI * 160; let at = 0
      $$('.donut circle').forEach((c, i) => { const s = (rows[i][1] / 100) * len; c.setAttribute('stroke', rows[i][2]); c.style.strokeDasharray = `${s - 21} ${len}`; c.style.strokeDashoffset = -(at + 10); at += s })
      $('#mt').innerHTML = `<div class="src h" style="grid-template-columns:1fr 100px;border-radius:0">${h}<span>Percentage</span></div>${rows.map((r) => `<div class="src fade" style="grid-template-columns:1fr 100px"><span class="row" style="color:#fff"><i class="dot" style="background:${r[2]}"></i>${r[0]}</span><span>${r[1]}%</span></div>`).join('')}`
    }
    $$('.seg button').forEach((b) => (b.onclick = () => pick(b.textContent)))
    requestAnimationFrame(() => pick('Opportunity'))
  },
  // the model picker, shown close up
  picker() {
    document.body.innerHTML = `<div id="mp" style="position:absolute;left:760px;top:260px;width:400px;height:420px"><button class="card row sel" style="width:100%;height:58px;padding:0 14px;gap:12px"></button><div class="menu" style="top:66px;left:0;right:0">${MODELS.map((m) => `<button>${img(m.id, 28)}${m.name}<span class="mut" style="margin-left:auto">${m.pct}%</span></button>`).join('')}</div></div>`
    const set = (m) => { $('.sel').innerHTML = `${img(m.id, 32)}<div>${m.name}<div class="mut" style="font-size:12px">Showing answers from this model</div></div><span style="margin-left:auto">${ic('caret-up-down')}</span>`; $('#mp').classList.remove('open'); $$('.menu button').forEach((b, k) => b.classList.toggle('on', MODELS[k] === m)) }
    $('#mp').addEventListener('click', (e) => e.target.closest('.sel') && $('#mp').classList.toggle('open'))
    $$('.menu button').forEach((b, i) => (b.onclick = () => set(MODELS[i])))
    set(MODELS[0])
  },
  // one board of the components in their states, for the design system section
  board() {
    document.body.innerHTML = `<div id="board" style="width:1512px;height:945px;overflow:hidden;padding:30px;display:grid;grid-template-columns:342px 1fr 400px;gap:20px;align-content:start">
      <div style="display:grid;gap:20px;align-content:start">${visCard(4)}<div class="card"><div class="row" style="flex-wrap:wrap;gap:10px"><span class="pill white">${ic('plus', 14)} Track New</span><span class="pill">Daily ${ic('caret-up-down', 14)}</span><span class="add">${ic('plus', 11)} Add More</span><span class="beta" style="margin:0">Beta</span><span class="pill" style="background:#cbf36c;color:#000">Next</span></div></div><div class="card row" style="flex-wrap:wrap;gap:10px"><span class="tag">4 Cites</span><span class="tag o">4 Mentions</span><span class="tag g">Comparison</span><span class="tag p">Problems</span><span class="tag n">Not visible</span></div></div>
      <div style="display:grid;gap:20px;align-content:start"><div class="card">${timelineHead()}<div class="chart" style="height:250px;margin-top:10px"></div></div><div class="card">${timelineHead()}<div class="chart" style="height:250px;margin-top:10px"></div></div><div class="card"><div class="seg"><button class="on">Overview</button><button>Model History</button><button>Scribble Cited</button></div><div class="bar" style="margin-bottom:0"><i style="width:40%">40%</i></div></div></div>
      <div class="kpis" style="grid-template-columns:1fr;gap:20px;align-content:start">${kpiQueries}${kpiRivals()}${kpiEngines()}${kpiEngines(3)}<div class="card" style="padding:0;height:auto;overflow:hidden">${QUERIES.slice(0, 2).map((q, i) => `<div class="q ${i ? '' : 'on'}">${q[0]}<div class="row">${tags(q)}</div></div>`).join('')}</div></div></div>`
    const [a, b] = $$('.chart'); lineChart(a, MODELS); lineChart(b, MODELS.slice(0, 2))
  },
}
document.fonts.ready.then(() => { VIEWS[view](); requestAnimationFrame(() => requestAnimationFrame(() => setArcs())) })
