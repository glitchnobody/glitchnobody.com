// The creator app, rebuilt from Figma. Every brand, creator and amount is fictional. The layout adapts to phones.
// creators.html?v=home | bounty | submit
const mono = (l, c, s = 48) => `<span class="mono" style="background:${c};width:${s}px;height:${s}px;font-size:${s * 0.42}px">${l}</span>`
const net = (n) => `<span class="sq">${n === 'x' ? ic('x-logo', 14) : img(n, 24)}</span>`
const chip = (i, t) => `<span class="chip s">${ic(i, 12)}${t}</span>`
const ST = {
  no: `<span class="chip">${ic('circle-half-tilt')}Not entered</span>`, rev: `<span class="chip" style="background:#221700;color:#fff9de">${ic('eye')}Under review</span>`,
  won: (n) => `<span class="chip lime">${ic('trophy')}Won $${n}</span>`, date: (d) => `<span class="chip light">${ic('calendar-blank')}${d}</span>`,
  days: (d) => `<span class="chip" style="background:#fbc606;color:#000">${ic('clock-countdown')}${d}</span>`, hrs: (d) => `<span class="chip" style="background:#320103;color:#f1383e">${ic('hourglass-low')}${d}</span>`,
}
const B = [
  [ST.date('24 June') + `<span class="chip" style="background:#180025;color:#f1d8fe">${ic('star')}Featured</span>`, ST.no, img('b1', 48), 'Explain open source to a first-time founder', 33, '1,200', ['text-t:Long', 'video:Long', 'scissors:Clip'], 'Write or film why your team picked an open source tool. Name the problem, show the switch, and link the docs you used. Your angle, your voice.', ['x', 'reddit', 'medium'], 1],
  [ST.days('2 days'), ST.rev, img('b2', 48), 'Remote work habits that lasted', 22, '2,500', ['video:Long', 'scissors:Clip'], 'Share one routine your remote team still keeps after a year, and what it replaced.', ['x']],
  [ST.hrs('22h 30min'), ST.won(20), mono('N', '#8fb4ff'), 'Community garden planner, reviewed', 12, '3,800', ['video:Long', 'scissors:Clip'], 'Try the planner for a week and show what you grew, honestly. Bad harvests count too.', ['x', 'youtube', 'instagram']],
  [ST.date('30 June'), ST.no, mono('L', '#7dffb0'), 'How small teams run approvals', 44, '1,900', ['text-t:Long', 'scissors:Clip'], 'Walk through a real approval flow, from the first request to the final yes.', ['x', 'linkedin']],
  [ST.days('5 days'), ST.no, mono('O', '#ffb8f2'), 'A beginner guide to home batteries', 61, '2,300', ['video:Long', 'scissors:Clip'], 'Explain sizing, cost and backup time to someone who has never bought one.', ['youtube', 'reddit']],
  [ST.date('8 July'), ST.won(200), mono('T', '#ffd84a'), 'Three budgets, one city trip', 111, '3,100', ['text-t:Long', 'scissors:Clip'], 'Plan the same weekend three ways and tell people which one you would book again.', ['instagram', 'x']],
]
const card = ([l, r, logo, name, n, usd, kinds, text, nets, f]) => `<article class="b in-anim ${f ? 'f' : ''}"><div class="row sp"><div class="row" style="gap:12px">${l}</div>${r}</div><div class="in">
  <div class="row sp" style="align-items:start"><div class="row" style="gap:10px"><span style="border-radius:50%;overflow:hidden;flex:none">${logo}</span><h3>${name}</h3></div><span class="chip" style="background:#000;color:#e8e8e8">${ic('users-three')}${n}</span></div>
  <div class="row sp"><span class="money">$${usd} in USDC</span><div class="row" style="gap:4px">${kinds.map((k) => chip(...k.split(':'))).join('')}</div></div><p>${text}</p>
  <div class="row sp ft"><div class="row" style="gap:4px">${nets.map(net).join('')}</div><span class="row sec" style="font-size:16px;gap:3px">View ${ic('arrow-right', 17)}</span></div></div></article>`
const LEADERS = ['skywalker88', 'moonbeam', 'sunshinegal', 'stargazer', 'riverrun', 'meadowsweet', 'breezebender']
const side = (lead) => `<div class="side"><div class="tabs" style="justify-content:space-between;padding-right:24px"><div class="logo"><img src="assets/logo.svg" width="32" alt="">Scribble</div><div class="row" style="gap:12px"><span class="tab on" style="color:#92959b">${ic('pencil-simple')}Edit Profile</span><span class="tab on" style="color:#92959b">${ic('sign-out')}</span></div></div>
  <div class="card prof"><div class="row" style="gap:8px">${img('me', 48)}<div><div style="font-size:18px">Dave.fren</div><span class="row sec" style="gap:2px">View public profile ${ic('arrow-up-right', 12)}</span></div></div><div class="row" style="gap:4px">${['x-logo', 'google-logo', 'instagram-logo'].map((i) => `<span class="sq">${ic(i, 12)}</span>`).join('')}</div><span class="sec">joined 24th March 2025</span>
  <div style="margin-top:auto;border-top:1px solid #1f1f1f;padding-top:12px;display:grid;gap:6px"><div class="stat" style="background:#cbf36c"><div><b>3</b>Bounties Won</div><span class="k" style="color:#cbf36c">${ic('trophy', 12)}</span></div><div class="stat" style="background:#ce77ff"><div><b>23</b>Entries</div><span class="k" style="color:#ce77ff">${ic('pencil-simple', 12)}</span></div></div></div>
  <div class="card lead"><p>${ic('trophy')}${lead}</p><div>${LEADERS.map((n, i) => { const usd = `<div class="usd">$${[940, 815, 720, 560, 500, 430, 385][i]}</div>`; return i < 3 ? `<div class="win"><i style="color:${['#f1a000', '#92959b', '#fbb8a1'][i]}">${i + 1}</i><div class="cap" style="width:${[290, 261, 217][i]}px"><div>${n}.fren${usd}</div>${img(`a${i + 1}`, 42).replace('alt', 'style="border-radius:50%" alt')}</div></div>` : `<div class="win"><i>${i + 1}</i>${img(`a${i + 1}`, 42).replace('alt', 'style="border-radius:50%" alt')}<div style="font-size:17px">${n}.fren${usd}</div></div>` }).join('')}</div></div></div>`
const topM = `<div class="mob top row sp"><div class="logo" style="padding:0"><img src="assets/logo.svg" width="32" alt="">Scribble</div><span class="btn lime" style="height:32px">${ic('wallet')}Wallet</span></div>`
const bot = `<div class="bot"><span class="on">${ic('money-wavy', 22)}Bounties</span><span class="sec" style="padding:0">${ic('clipboard-text', 22)}My Entries</span>${img('me', 26)}</div>`
const shell = (tab, panel) => ($('.app').innerHTML = `${side(view === 'home' ? 'Global leaderboard' : 'Winners')}<div class="main"><div class="tabs desk" style="justify-content:space-between;padding-left:24px"><div class="row" style="gap:12px"><span class="tab on">${tab}</span><span class="tab">${ic('clipboard-text')}My Submissions</span></div><div class="row" style="gap:4px;padding-bottom:4px"><span class="btn">${ic('gear-fine')}Settings</span><span class="btn lime">${ic('wallet')}Wallet</span></div></div><div class="card panel">${topM}${panel}</div></div>${bot}`)

const submitCard = `<div class="card sub"><div class="h">${ic('circle-half-tilt', 18)}My Submissions<b>0 submits</b></div><div class="bd"><span>Submission Link</span><label class="link"><input placeholder="paste your submission link here" aria-label="Submission link">${ic('clipboard-text')}</label>
  <div class="cat"><div><div class="row sp">Select Category ${ic('caret-down', 14)}</div><div class="row" style="gap:16px;margin-top:9px">${['Tech', 'Community', 'Explained'].map((c) => `<button class="radio"><i></i>${c}</button>`).join('')}</div></div></div>
  <div class="row act" style="justify-content:flex-end;border-bottom:1px solid #1f1f1f;padding-bottom:12px"><span class="btn">Add another link ${ic('plus', 14)}</span><span class="btn">Submit ${ic('arrow-right', 14)}</span></div><div class="row" style="gap:4px">${['x', 'reddit', 'medium'].map(net).join('')}</div><span class="sec">This bounty accepts multiple entries</span></div></div>`
const wire = () => {
  const sub = $('.sub'), input = $('.link input')
  input.oninput = () => sub.classList.toggle('has', input.value.length > 8)
  $$('.radio').forEach((r) => (r.onclick = () => { $$('.radio').forEach((o) => o.classList.toggle('on', o === r)); sub.classList.add('ready') }))
}
const LUMEN = mono('L', 'linear-gradient(135deg,#cbf36c,#7dffb0)', 56)
const VIEWS = {
  home() {
    shell(`${ic('money-wavy')}Bounties`, `<div class="tools"><div class="row" style="gap:12px;flex:1"><label class="search">${ic('magnifying-glass')}<input placeholder="Search Bounties" aria-label="Search bounties"></label><span class="btn desk" style="height:34px;border-radius:8px">${ic('funnel-simple', 18)}Newest First ${ic('caret-down', 14)}</span><span class="btn mob" style="height:34px;border-radius:8px;padding:0 8px">${ic('funnel-simple', 18)}</span></div><span class="btn desk sec" style="height:34px;border-radius:8px;font-size:12px">${ic('plus-circle')}Launch a Bounty</span></div><div class="cards"></div>`)
    let shown = ''
    const draw = (q) => {
      const hits = B.filter((b) => `${b[3]} ${b[7]}`.toLowerCase().includes(q.toLowerCase())), key = hits.map((b) => b[3]).join()
      if (key === shown) return // typing that changes nothing must not replay the entrance
      shown = key; $('.cards').innerHTML = hits.map(card).join('')
      $$('.b').forEach((b, i) => (b.style.animationDelay = `${i * 40}ms`))
    }
    draw(''); $('.search input').oninput = (e) => draw(e.target.value)
  },
  bounty() {
    const row = (a, b) => `<div><span>${a}</span><span>${b}</span></div>`
    shell(`${ic('arrow-left')}Bounties / Lumen`, `<div class="detail"><div class="mob row sp" style="font-size:16px;font-weight:500"><span class="row">${ic('arrow-left')}Bounties / Lumen</span><span class="btn">${ic('arrow-up-right', 14)}View All Submissions</span></div>
      <article class="b f"><div class="row sp"><div class="row" style="gap:12px">${B[0][0]}</div>${ST.no}</div><div class="in"><div class="row sp" style="align-items:start"><div class="row" style="gap:10px">${LUMEN}<div style="display:grid;gap:6px"><span style="font-size:18px">Lumen</span><div class="row"><span class="sq">${ic('x-logo', 13)}</span><span class="btn light" style="height:24px;font-size:12px">${ic('globe', 14)}Website</span></div></div></div><span class="chip" style="background:#000;color:#e8e8e8">${ic('users-three')}12</span></div>
      <div class="row sp" style="flex-wrap:wrap"><span class="money" style="font-size:19px">$500 in USDC</span><div class="row" style="gap:4px">${['text-t:Long', 'video:Long', 'scissors:Clip'].map((k) => chip(...k.split(':'))).join('')}</div></div><p style="border-top:1px solid #1f1f1f;padding-top:12px">A home energy planner that shows what your battery, panels and car are doing, hour by hour.</p></div></article>
      <div class="cols"><div style="display:grid;gap:12px"><div class="row sp"><span class="seg"><span class="on">Overview</span><span>FAQs</span></span><span class="btn lime mob" style="height:32px">${ic('pencil-simple', 14)}Submit Entry</span></div><div class="doc"><h4>Bounty Live: April 22nd - Deadline: May 8th, 2026</h4><h4>1. About the project</h4><div class="t">${row('Project', 'Lumen')}${row('Category', 'Home energy planning')}${row('Stage', 'Open beta')}${row('Platforms', 'Web, iOS and Android')}${row('Tone', 'Plain and practical, no hype')}</div>
      <h4>2. What to cover</h4><p class="sec" style="line-height:1.5">Show how you plan a day of energy use: when the battery fills, when the car charges, and what the bill looks like after. Screenshots of your own dashboard are welcome.</p><h4>3. Questions worth answering</h4><p class="sec" style="line-height:1.5">What size battery does a small home need? Is it cheaper to charge a car at night? How long does a backup last?</p></div></div><div class="desk">${submitCard}</div></div></div>`)
    wire()
  },
  // phone: the submission sheet with entries already in
  submit() {
    document.body.innerHTML = `<div style="padding:62px 14px"><div class="card" style="padding:18px 11px;border-radius:12px;height:100vh"><div class="row sp" style="margin-bottom:14px"><div class="row" style="gap:10px">${LUMEN}<div><div style="font-size:17px">Submit Entry</div><span class="sec">Lumen</span></div></div><span class="btn" style="height:34px;padding:0 9px">${ic('x')}</span></div>${submitCard}
      <div class="card" style="margin-top:22px;overflow:hidden"><div class="row" style="background:#180025;padding:9px 10px;font-size:16px;font-weight:500">${ic('pencil-simple', 18)}My Entries</div><div style="padding:12px;display:grid;grid-template-columns:minmax(0,1fr);gap:12px"><span>Removal allowed till 22nd April</span>${[['x', 'What my battery does at 2am', 'x.com/dave_fren/status/20469'], ['reddit', 'One month with a home battery', 'reddit.com/r/homeenergy/comments/1k']].map((e) => `<div class="row" style="gap:9px">${net(e[0])}<div style="min-width:0;flex:1">${e[1]}<div class="sec" style="font-size:12px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${e[2]}</div></div><span class="sq" style="width:30px;height:30px">${ic('eye', 14)}</span><span class="sq" style="width:30px;height:30px">${ic('pencil-simple', 14)}</span></div>`).join('')}</div></div></div></div>`
    wire(); $('.sub b').textContent = '2 submits'; $('.link input').value = 'https://x.com/dave_fren/status/20512'; $('.link input').oninput(); $$('.radio')[2].click()
  },
}
document.fonts.ready.then(() => VIEWS[view]())
