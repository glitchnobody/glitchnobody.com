// The contact composer's behaviour, ported from siddhantvij.com (js/dialogs.js and js/copy.js): openers, country code
// picker, validation, sending to /api/contact, copy button, and the phone drawer (keyboard lift, swipe down to close).
// Anything with data-open="contact" opens it; without JavaScript those stay plain mailto: links.

const COUNTRIES = 'AF93 AL355 DZ213 AS1684 AD376 AO244 AI1264 AG1268 AR54 AM374 AW297 AU61 AT43 AZ994 BS1242 BH973 BD880 BB1246 BY375 BE32 BZ501 BJ229 BM1441 BT975 BO591 BA387 BW267 BR55 VG1284 BN673 BG359 BF226 BI257 KH855 CM237 CA1 CV238 KY1345 CF236 TD235 CL56 CN86 CO57 KM269 CG242 CD243 CK682 CR506 CI225 HR385 CU53 CW599 CY357 CZ420 DK45 DJ253 DM1767 DO1809 EC593 EG20 SV503 GQ240 ER291 EE372 SZ268 ET251 FK500 FO298 FJ679 FI358 FR33 GF594 PF689 GA241 GM220 GE995 DE49 GH233 GI350 GR30 GL299 GD1473 GP590 GU1671 GT502 GN224 GW245 GY592 HT509 HN504 HK852 HU36 IS354 IN91 ID62 IR98 IQ964 IE353 IL972 IT39 JM1876 JP81 JO962 KZ7 KE254 KI686 XK383 KW965 KG996 LA856 LV371 LB961 LS266 LR231 LY218 LI423 LT370 LU352 MO853 MG261 MW265 MY60 MV960 ML223 MT356 MH692 MQ596 MR222 MU230 YT262 MX52 FM691 MD373 MC377 MN976 ME382 MS1664 MA212 MZ258 MM95 NA264 NR674 NP977 NL31 NC687 NZ64 NI505 NE227 NG234 NU683 KP850 MK389 MP1670 NO47 OM968 PK92 PW680 PS970 PA507 PG675 PY595 PE51 PH63 PL48 PT351 PR1787 QA974 RE262 RO40 RU7 RW250 WS685 SM378 ST239 SA966 SN221 RS381 SC248 SL232 SG65 SX1721 SK421 SI386 SB677 SO252 ZA27 KR82 SS211 ES34 LK94 SH290 KN1869 LC1758 PM508 VC1784 SD249 SR597 SE46 CH41 SY963 TW886 TJ992 TZ255 TH66 TL670 TG228 TK690 TO676 TT1868 TN216 TR90 TM993 TC1649 TV688 UG256 UA380 AE971 GB44 US1 UY598 UZ998 VU678 VA379 VE58 VN84 VI1340 WF681 YE967 ZM260 ZW263'

export const CONTACT_EMAIL = 'hey@glitchnobody.com'

/** Wires up the composer. Returns a cleanup that removes every listener it added. */
export function initContact(dialog: HTMLDialogElement): () => void {
  const off: Array<() => void> = []
  const on = <K extends keyof DocumentEventMap>(
    target: Document | HTMLElement | VisualViewport,
    type: K | string,
    fn: (e: any) => void,
    opts?: AddEventListenerOptions,
  ) => {
    target.addEventListener(type, fn, opts)
    off.push(() => target.removeEventListener(type, fn, opts))
  }
  const form = dialog.querySelector('form')!
  const status = form.querySelector<HTMLElement>('.status')!
  const send = form.querySelector<HTMLButtonElement>('[type=submit]')!
  const sendText = send.textContent
  const phoneWidth = matchMedia('(max-width: 560px)')

  // Openers are buttons, not mailto: links: no href means no "mailto:" tooltip and no address in the status bar
  document.querySelectorAll<HTMLAnchorElement>('a[data-open="contact"]').forEach((a) => {
    a.removeAttribute('href')
    a.setAttribute('role', 'button')
    a.tabIndex = 0
  })
  on(document, 'keydown', (e: KeyboardEvent) => {
    const a = (e.target as HTMLElement).closest?.('a[data-open]')
    if (a && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      ;(a as HTMLElement).click()
    }
  })

  // country code picker: every country, flag emoji built from the region code, searchable, default from the visitor's location
  const box = form.querySelector<HTMLElement>('[data-cc]')!
  const hidden = box.querySelector<HTMLInputElement>('input[name=cc]')!
  const btn = box.querySelector<HTMLButtonElement>('.cc-btn')!
  const pop = box.querySelector<HTMLElement>('.cc-pop')!
  const q = box.querySelector<HTMLInputElement>('.cc-q')!
  const ul = pop.querySelector('ul')!
  let names: Intl.DisplayNames | undefined
  try {
    names = new Intl.DisplayNames(['en'], { type: 'region' })
  } catch {
    // region codes are shown instead
  }
  const flag = (r: string) => String.fromCodePoint(...[...r].map((x) => 127397 + x.charCodeAt(0)))
  const items = COUNTRIES.split(' ')
    .map((c) => ({ r: c.slice(0, 2), d: '+' + c.slice(2), n: names?.of(c.slice(0, 2)) || c.slice(0, 2) }))
    .sort((x, y) => x.n.localeCompare(y.n))
  let home = 'IN'
  let cur = ''
  let shown = items
  let active = 0
  let touched = false
  try {
    const r = new Intl.Locale(navigator.language).maximize().region
    if (items.some((c) => c.r === r)) home = r!
  } catch {
    // keep the default
  }
  const pick = (r: string) => {
    const c = items.find((x) => x.r === r)
    if (!c) return
    cur = r
    hidden.value = c.d
    btn.querySelector('.fl')!.textContent = flag(r)
    btn.querySelector('.dc')!.textContent = c.d
  }
  const setCountry = () => pick(home)
  const mark = () => {
    ;[...ul.children].forEach((li, i) => li.classList.toggle('on', i === active))
    ul.children[active]?.scrollIntoView({ block: 'nearest' })
    q.setAttribute('aria-activedescendant', ul.children[active]?.id || '')
  }
  const render = () => {
    ul.innerHTML =
      shown
        .map(
          (c) =>
            `<li role="option" id="cc-${c.r}" data-r="${c.r}" aria-selected="${c.r === cur}"><span class="fl">${flag(c.r)}</span><span class="nm">${c.n}</span><span class="dc">${c.d}</span></li>`,
        )
        .join('') || '<li class="none">No country found</li>'
    mark()
  }
  const filter = () => {
    const t = q.value.trim().toLowerCase().replace(/^\+/, '')
    shown = t ? items.filter((c) => c.n.toLowerCase().includes(t) || c.d.slice(1).startsWith(t) || c.r.toLowerCase() === t) : items
    active = 0
    render()
  }
  const openList = () => {
    q.value = ''
    shown = items
    active = Math.max(0, items.findIndex((c) => c.r === cur))
    pop.hidden = false
    btn.setAttribute('aria-expanded', 'true')
    render()
    q.focus({ preventScroll: true })
  }
  const closeList = (back?: boolean) => {
    pop.hidden = true
    btn.setAttribute('aria-expanded', 'false')
    if (back) btn.focus()
  }
  const choose = (r: string) => {
    pick(r)
    touched = true
    closeList(true)
  }
  setCountry()
  on(btn, 'click', () => (pop.hidden ? openList() : closeList()))
  on(q, 'input', filter)
  on(q, 'keydown', (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      active = Math.max(0, Math.min(shown.length - 1, active + (e.key === 'ArrowDown' ? 1 : -1)))
      mark()
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (shown[active]) choose(shown[active].r)
    } else if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation() // closes the list, not the dialog
      closeList(true)
    }
  })
  on(ul, 'click', (e: MouseEvent) => {
    const li = (e.target as HTMLElement).closest<HTMLElement>('li[data-r]')
    if (li) choose(li.dataset.r!)
  })
  on(document, 'click', (e: MouseEvent) => {
    if (!pop.hidden && !box.contains(e.target as Node)) closeList()
  })
  on(dialog, 'close', () => closeList())
  // /api/country answers with the visitor's country (from Cloudflare), asked on first open so the page load makes no extra request
  let asked = false
  const locate = () => {
    if (asked) return
    asked = true
    fetch('/api/country')
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { country?: string } | null) => {
        if (!d?.country || !items.some((c) => c.r === d.country)) return
        home = d.country
        if (!touched) setCountry()
      })
      .catch(() => {})
  }

  // validation: no browser bubbles. An empty field turns red and its placeholder becomes the error;
  // a field with something wrong in it turns red and the message appears in the red notice above Send.
  const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input:not([type=hidden]):not(.hp):not(.cc-q), textarea')]
  fields.forEach((el) => {
    el.dataset.ph = el.placeholder
  })
  const ASK: Record<string, string> = { email: 'your email', name: 'your name', subject: 'a subject', message: 'a message', phone: 'a phone number' }
  const problem = (el: HTMLInputElement | HTMLTextAreaElement) => {
    const v = el.value.trim()
    if (!v) return el.required ? 'Please enter ' + (ASK[el.name] || 'this field') : ''
    if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "That email doesn't look right"
    if (el.name === 'phone' && !/^\d{4,15}$/.test(v)) return "That phone number doesn't look right"
    return ''
  }
  const clear = (el: HTMLInputElement | HTMLTextAreaElement) => {
    el.classList.remove('bad')
    el.removeAttribute('aria-invalid')
    el.placeholder = el.dataset.ph!
    if (form.dataset.state === 'invalid' && !form.querySelector('.bad')) {
      form.dataset.state = 'idle'
      status.textContent = ''
    }
  }
  const validate = () => {
    let first: HTMLElement | null = null
    let notice = ''
    fields.forEach((el) => {
      const msg = problem(el)
      if (!msg) return clear(el)
      el.classList.add('bad')
      el.setAttribute('aria-invalid', 'true')
      if (el.value.trim()) notice = notice || msg
      else el.placeholder = msg
      first = first || el
    })
    ;(first as HTMLElement | null)?.focus()
    form.dataset.state = notice ? 'invalid' : 'idle'
    status.textContent = notice
    return !first
  }
  fields.forEach((el) => on(el, 'input', () => clear(el)))
  const phone = form.querySelector<HTMLInputElement>('[name=phone]')!
  phone.inputMode = 'numeric'
  on(phone, 'input', () => {
    phone.value = phone.value.replace(/\D/g, '') // digits only; the country code is the picker
  })
  on(dialog, 'close', () => fields.forEach(clear))

  // open: resets the send state; nothing is focused, so no keyboard pops up on phones
  on(document, 'click', (e: MouseEvent) => {
    if (!(e.target as HTMLElement).closest?.('[data-open="contact"]')) return
    e.preventDefault()
    status.textContent = ''
    form.dataset.state = 'idle'
    send.textContent = sendText
    locate()
    // nothing inside is focused on open: autofocus on the <dialog> itself makes showModal focus the dialog, not its
    // first field (Safari and Firefox otherwise pick one); the focus() call covers browsers that ignore it
    dialog.setAttribute('autofocus', '')
    dialog.tabIndex = -1
    dialog.showModal()
    dialog.focus({ preventScroll: true })
  })
  on(dialog, 'click', (e: MouseEvent) => {
    if (e.target === dialog) dialog.close() // click on the backdrop
  })
  on(form.querySelector<HTMLElement>('[data-close]')!, 'click', () => dialog.close())

  let closeTimer = 0
  on(form, 'submit', async (e: SubmitEvent) => {
    e.preventDefault()
    if (!validate()) return
    send.disabled = true
    form.dataset.state = 'loading'
    send.textContent = 'Sending...'
    status.textContent = ''
    try {
      const data = Object.fromEntries(new FormData(form)) as Record<string, string>
      data.phone = data.phone.trim() ? data.cc + ' ' + data.phone.trim() : '' // the form field holds only the number
      delete data.cc
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })
      if (!res.ok) throw new Error(((await res.json().catch(() => ({}))) as { error?: string }).error)
      form.reset()
      setCountry()
      form.dataset.state = 'success'
      status.textContent = 'Thanks, your message is on its way.'
      closeTimer = window.setTimeout(() => dialog.close(), 2600)
    } catch (err) {
      form.dataset.state = 'error'
      send.textContent = 'Try again'
      status.textContent = (err as Error).message || `Something went wrong. Please email ${CONTACT_EMAIL} instead.`
    }
    send.disabled = false
  })
  off.push(() => clearTimeout(closeTimer))

  // copy button: puts the address on the clipboard, shows a tick and floats a "Copied" label upwards
  on(form, 'click', async (e: MouseEvent) => {
    const button = (e.target as HTMLElement).closest<HTMLElement & { timer?: number }>('[data-copy]')
    if (!button) return
    try {
      await navigator.clipboard.writeText(button.dataset.copy!)
    } catch {
      const field = document.createElement('textarea') // fallback when the clipboard API is blocked
      field.value = button.dataset.copy!
      document.body.append(field)
      field.select()
      document.execCommand('copy')
      field.remove()
    }
    button.querySelector('.pop')?.remove() // a quick second click starts a fresh label
    const label = document.createElement('span')
    label.className = 'pop'
    label.setAttribute('aria-hidden', 'true')
    label.textContent = 'Copied'
    label.addEventListener('animationend', () => label.remove())
    button.append(label)
    button.classList.add('done')
    button.setAttribute('aria-label', 'Copied')
    clearTimeout(button.timer)
    button.timer = window.setTimeout(() => {
      button.classList.remove('done')
      button.setAttribute('aria-label', 'Copy email address')
    }, 1600)
  })

  // Keyboard on phones: lift the drawer by however much of the screen the keyboard covers, shrink its max height to
  // what is left, and scroll the focused field into view
  const vv = window.visualViewport
  if (vv) {
    const root = document.documentElement.style
    const sync = () => {
      const kb = Math.max(0, innerHeight - vv.height - vv.offsetTop)
      root.setProperty('--kb', (kb > 1 ? kb : 0) + 'px')
      root.setProperty('--vvh', vv.height + 'px')
    }
    on(vv, 'resize', sync)
    on(vv, 'scroll', sync)
    sync()
    on(dialog, 'focusin', (e: FocusEvent) => {
      if (!phoneWidth.matches) return
      setTimeout(() => (e.target as HTMLElement).scrollIntoView({ block: 'center', behavior: 'smooth' }), 300) // after the keyboard has opened
    })
  }

  // Swipe down to close: drag from the top handle, or from anywhere once the content is scrolled to the top
  let startY = 0
  let dy = 0
  let drag = false
  let t0 = 0
  let armed = false
  on(
    dialog,
    'touchstart',
    (e: TouchEvent) => {
      armed = phoneWidth.matches && !(e.target as HTMLElement).closest('input, textarea, button, a')
      if (!armed) return
      const y = e.touches[0].clientY
      armed = dialog.scrollTop <= 0 || y - dialog.getBoundingClientRect().top < 40
      startY = y
      dy = 0
      drag = false
      t0 = Date.now()
    },
    { passive: true },
  )
  on(
    dialog,
    'touchmove',
    (e: TouchEvent) => {
      if (!armed) return
      dy = e.touches[0].clientY - startY
      if (!drag) {
        if (dy <= 6) return // an upward move is a normal scroll
        drag = true
        dialog.style.transition = 'none'
      }
      e.preventDefault()
      dialog.style.transform = `translateY(${Math.max(0, dy)}px)`
    },
    { passive: false },
  )
  const end = () => {
    if (!drag) return
    drag = armed = false
    dialog.style.transition = ''
    dialog.style.transform = '' // springs back, or the CSS slides it the rest of the way down on close
    const fast = dy / Math.max(1, Date.now() - t0) > 0.5 // px per ms
    if (dy > dialog.offsetHeight * 0.3 || fast) dialog.close()
  }
  on(dialog, 'touchend', end)
  on(dialog, 'touchcancel', end)

  return () => off.forEach((f) => f())
}
