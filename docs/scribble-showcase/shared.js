// Helpers shared by both Scribble pages: icons, the line chart, and small DOM shortcuts.
const $ = (s, r = document) => r.querySelector(s)
const $$ = (s, r = document) => [...r.querySelectorAll(s)]
const ic = (n, s = 16) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 256 256" fill="currentColor">${ICONS[n]}</svg>`
const img = (n, s, c = '') => `<img src="assets/${n}.webp" width="${s}" height="${s}" class="${c}" alt="">`
const view = new URLSearchParams(location.search).get('v')

const DAYS = ['23 Apr', '24 Apr', '25 Apr', '26 Apr', '27 Apr', '28 Apr', '29 Apr', '30 Apr', '1 May']

// Lines draw in on render; hovering shows every series at the nearest day.
function lineChart(el, series, max = 6) {
  const W = el.clientWidth, H = el.clientHeight, l = 34, r = 26, t = 12, b = 40
  const x = (i) => l + 20 + ((W - l - r - 20) * i) / (DAYS.length - 1)
  const y = (v) => H - b - ((H - t - b) * v) / max
  const grid = Array.from({ length: max + 1 }, (_, i) => `<line x1="${l}" x2="${W}" y1="${y(i)}" y2="${y(i)}" stroke="#1a1a1a"/><text x="4" y="${y(i) + 4}">${i}</text>`).join('')
  const lines = series.map((s, k) => `
    <path d="M${s.data.map((v, i) => `${x(i)} ${y(v)}`).join('L')}" pathLength="1" stroke="${s.color}" class="draw" style="animation-delay:${k * 70}ms"/>
    <circle cx="${x(0)}" cy="${y(s.data[0])}" r="4.5" fill="${s.color}"/>
    <circle cx="${x(8)}" cy="${y(s.data[8])}" r="4.5" fill="${s.color}" class="pop" style="animation-delay:${1100 + k * 70}ms"/>`).join('')
  el.innerHTML = `<svg width="${W}" height="${H}">${grid}${DAYS.map((d, i) => `<text x="${x(i)}" y="${H - 10}" text-anchor="middle">${d}</text>`).join('')}<line class="guide" y1="${t}" y2="${H - b}" stroke="#92959b" stroke-dasharray="3 4" opacity="0"/>${lines}</svg><div class="tip"></div>`
  const guide = $('.guide', el), tip = $('.tip', el)
  el.onmousemove = (e) => {
    const i = Math.max(0, Math.min(8, Math.round(((e.clientX - el.getBoundingClientRect().left - x(0)) / (x(8) - x(0))) * 8)))
    guide.setAttribute('x1', x(i)); guide.setAttribute('x2', x(i)); guide.setAttribute('opacity', 1)
    tip.innerHTML = `<b>${DAYS[i]}</b>${series.map((s) => `<div><i style="background:${s.color}"></i>${s.name}<span>${s.data[i]}</span></div>`).join('')}`
    tip.style.opacity = 1
    tip.style.transform = `translate(${x(i) + (i > 5 ? -tip.offsetWidth - 14 : 14)}px, 14px)`
  }
  el.onmouseleave = () => { guide.setAttribute('opacity', 0); tip.style.opacity = 0 }
}
