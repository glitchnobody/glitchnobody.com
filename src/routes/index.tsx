import { createFileRoute, Link } from '@tanstack/react-router'
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import HeroScene, { RETURN_WIPE } from '../components/hero/HeroScene'
import type { Stage } from '../components/hero/HeroScene'
import { Icon } from '@iconify/react'
import ThemeToggle from '../components/ThemeToggle'
import ContactDialog from '../components/ContactDialog'
import SiteNav from '../components/SiteNav'
import { PROJECTS } from '../work/projects'
import ProjectCover from '../components/work/ProjectCover'
import { arrowUpRight, chevronDown, flask, instagram, linkedin, xLogo } from '../components/icons'

export const Route = createFileRoute('/')({
  // the 3D model starts downloading with the page, not once the scene's code has loaded
  head: () => ({ links: [{ rel: 'preload', href: '/hero/scene.glb', as: 'fetch', crossOrigin: 'anonymous' }] }),
  component: App,
})

const clamp01 = (x: number) => Math.min(1, Math.max(0, x))
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2)

const INTRO = 'I’m a product designer and developer with 6+ years of experience building experiences people want to keep coming back to.'
const INTRO_BAND = 6 // letters in the coloured edge (blue, coral, amber) between the read and unread text

function App() {
  const [stage, setStage] = useState<Stage>('loading')
  const mainEl = useRef<HTMLElement>(null)
  const scroller = useRef<HTMLElement>(null)
  const stageEl = useRef<HTMLDivElement>(null)
  const navEl = useRef<HTMLElement>(null)
  const hintEl = useRef<HTMLDivElement>(null)
  const introEl = useRef<HTMLParagraphElement>(null)
  // shared with the 3D scene: how far through the scroll story we are, 0-1, damped
  const scroll = useRef({ smooth: 0 }).current
  // Back on the home page after the intro has played (see HeroScene): the page is shown as it was left, at the
  // scroll position the router restores, while the scene builds and animates into place.
  const returning = useRef(typeof document !== 'undefined' && document.documentElement.dataset.intro === 'skip').current
  const settleFrom = useRef(0) // when a returning scene started easing from its top pose to the scroll position
  const hashed = useRef(false) // the first layout tick has run (and re-scrolled to a #section link)

  // The page does not scroll until the intro has played.
  useEffect(() => {
    history.scrollRestoration = 'manual'
    if (!returning) window.scrollTo(0, 0)
  }, [returning])
  useEffect(() => {
    const html = document.documentElement
    html.style.overflow = stage === 'done' || returning ? '' : 'hidden'
    return () => {
      html.style.overflow = ''
    }
  }, [stage, returning])

  // a layout effect: its first tick runs before paint, so a returning page never shows a frame with the wrong card
  useLayoutEffect(() => {
    // touch screens get a 4:5 portrait card instead of the 16:11 one
    const touch = !matchMedia('(hover: hover) and (pointer: fine)').matches
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let cardKey = ''
    let introKey = -1
    const letters = introEl.current?.querySelectorAll<HTMLElement>('[data-l]') ?? []
    // per-frame flags, written only when they change
    const flag = (el: HTMLElement | null, key: string, on: boolean) => {
      if (el && el.dataset[key] !== String(on)) el.dataset[key] = String(on)
    }
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const el = scroller.current
      const main = mainEl.current
      const st = stageEl.current
      if (!el || !main || !st) return
      const H = st.offsetHeight // the pinned stage (100svh): one screen of scroll runs the whole sequence
      const scrolled = stage === 'done' || returning ? Math.max(0, -el.getBoundingClientRect().top) : 0
      // one progress value runs the card shrink and the scene's camera and float: 0 to 1 over one screen
      const raw = clamp01(scrolled / H)
      // The scene follows it damped, from when it is in: a returning scene starts at the top pose and eases to here.
      if (stage === 'done') {
        if (returning && !settleFrom.current) settleFrom.current = now
        const settle = returning ? (now - settleFrom.current) / 1000 / RETURN_WIPE : 1
        // a returning scene eases from its top pose in step with the colour wipe, then follows the scroll as usual
        if (settle < 1) scroll.smooth = raw * easeInOut(settle)
        else scroll.smooth += (raw - scroll.smooth) * (1 - Math.exp(-dt * 7))
      }
      if (Math.abs(raw - scroll.smooth) < 0.0004) scroll.smooth = raw
      {
        // the card's final rect: the page wrapper's width (max 1400px, gutter 16px, or 60px from 640px up; see
        // .wrap in styles.css) 65vh tall, or a 5:7 portrait on phones, below the notch. The scene is cropped to it, p of the way there; the section below starts at its bottom edge.
        const p = still ? 1 : raw
        const w = document.documentElement.clientWidth
        const cw = Math.min(1400, w - 2 * (w < 640 ? 16 : 60))
        const top = 72
        const ch = Math.min(touch || w < 640 ? cw * 1.4 : H * 0.65, H - top - 48)
        const bottom = H - top - ch
        const key = `${p}|${w}|${H}`
        if (key !== cardKey) {
          cardKey = key
          const s = main.style
          s.setProperty('--p', String(p))
          s.setProperty('--m', `${((w - cw) / 2) * p}px`)
          s.setProperty('--t', `${top * p}px`)
          s.setProperty('--b', `${bottom * p}px`)
          s.setProperty('--r', `${16 * p}px`)
          s.setProperty('--card-gap', `${bottom}px`)
        }
      }
      // the intro line reads in letter by letter with scroll: its top going from 85% to 35% of the screen.
      // Read letters are ink, the edge runs blue / coral / amber (as the hero heading), unread ones are faint.
      const intro = introEl.current
      if (intro) {
        const n = letters.length
        const vh = window.innerHeight
        const prog = still ? 1 : clamp01((vh * 0.85 - intro.getBoundingClientRect().top) / (vh * 0.5))
        const edge = Math.round(prog * (n + INTRO_BAND))
        if (edge !== introKey) {
          introKey = edge
          letters.forEach((l, i) => {
            const u = edge - i
            l.dataset.s = u >= INTRO_BAND ? 'read' : u <= 0 ? 'unread' : String(Math.ceil((u / INTRO_BAND) * 3))
          })
        }
      }
      // the header opens out of the notch as the heading reveals, then stays
      flag(navEl.current, 'open', stage === 'reveal' || stage === 'done')
      // the scroll hint shows once the intro is over, until scrolling starts
      flag(hintEl.current, 'show', stage === 'done' && scrolled < 40)
    }
    // first tick before paint, but after the commit's other effects (the router's scroll restoration among them)
    let dead = false
    queueMicrotask(() => {
      if (dead) return
      // A link to a section (e.g. a case study's Home → #projects): the router scrolled to it before this first tick
      // sized the card, which moves the sections. If the target sits where that scroll put it (not where a restored
      // scroll position left it), put it there again once the layout is final.
      const target = returning && !hashed.current && location.hash ? document.getElementById(location.hash.slice(1)) : null
      const placed = target && Math.abs(target.getBoundingClientRect().top - parseFloat(getComputedStyle(target).scrollMarginTop)) < 2
      hashed.current = true
      tick(performance.now())
      if (placed) target.scrollIntoView()
    })
    return () => {
      dead = true
      cancelAnimationFrame(raf)
    }
  }, [stage, scroll, returning])

  return (
    <main ref={mainEl}>
      <ThemeToggle />
      {/* Header after getuni.co: a black notch that opens out to full width, then its contents fade in. */}
      <SiteNav navRef={navEl} open={false} />
      <section ref={scroller} className="scroller">
        <div ref={stageEl} className="stage">
          <div className="card-shadow" />
          <div className="card">
            <HeroScene onStage={setStage} scroll={scroll} />
            <div ref={hintEl} data-show="false" className="scroll-hint glass" aria-hidden="true">
              Scroll to view
              <Icon icon={chevronDown} className="scroll-hint-icon" />
            </div>
            <header className="title-text">
              <h1>GlitchNobody</h1>
              <p>aka Siddhant Vij</p>
            </header>
          </div>
        </div>
      </section>
      <section id="work" className="work relative pt-6 pb-24 text-center sm:pt-12 sm:pb-32">
        <div className="wrap">
          <p ref={introEl} className="reveal-text mx-auto max-w-[34ch] text-[clamp(1.5rem,3.4vw,3rem)] font-semibold leading-[1.15] tracking-tight">
            <span className="sr-only">{INTRO}</span>
            {INTRO.split(' ').map((word, w) => (
              <Fragment key={w}>
                {w > 0 && ' '}
                <span aria-hidden="true" className="whitespace-nowrap">
                  {[...word].map((c, i) => (
                    <span key={i} data-l="">
                      {c}
                    </span>
                  ))}
                </span>
              </Fragment>
            ))}
          </p>
          {/* design process beside the projects (after jkane.co): stacked until 1024px, then a sticky column on the left */}
          {/* id: the case studies' Home links come back here (scroll-mt clears the fixed header) */}
          <div id="projects" className="mt-16 grid scroll-mt-24 grid-cols-1 gap-10 text-left sm:mt-24 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[400px_minmax(0,1fr)]">
            <aside className="lg:sticky lg:top-24 lg:self-start">
              {/* a social-profile card: cover, photo, socials and Contact (opens the composer), name, bio, live projects */}
              <div className="profile project">
                <div className="profile-cover" />
                <div className="px-5 pb-6 sm:px-6">
                  <div className="flex items-start justify-between gap-3">
                    <img src="/profile.webp" alt="Siddhant Vij" width={96} height={96} className="profile-photo" />
                    <div className="mt-3 flex items-center gap-1">
                      {[
                        { href: 'https://x.com/glitchnobody', label: 'X', icon: xLogo },
                        { href: 'https://www.linkedin.com/in/glitchnobody', label: 'LinkedIn', icon: linkedin },
                        { href: 'https://www.instagram.com/glitch.nobody', label: 'Instagram', icon: instagram },
                      ].map((s) => (
                        <a key={s.label} href={s.href} target="_blank" rel="noopener" aria-label={s.label} className="profile-social">
                          <Icon icon={s.icon} aria-hidden="true" />
                        </a>
                      ))}
                      <button type="button" data-open="contact" className="profile-contact">
                        Contact
                      </button>
                    </div>
                  </div>
                  <h2 className="mt-3 flex items-center gap-1.5 text-2xl font-semibold tracking-tight">
                    Sid
                    <span className="profile-badge" aria-hidden="true" />
                  </h2>
                  <p className="text-[15px] text-[var(--fg-3)]">@glitchnobody</p>
                  <p className="mt-4 text-base leading-[1.9] text-[var(--fg-2)]">
                    To view more projects take a look at the <a href="/work" className="text-link">All Work</a> page. Also take a look
                    at the links below to view some selected live projects.
                  </p>
                </div>
              </div>
              {/* selected live projects */}
              <ul className="project mt-4 space-y-4 p-5 sm:p-6">
                <li className="flex items-center gap-3">
                  <span className="link-tile" aria-hidden="true">
                    <Icon icon={flask} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <a href="https://labs.glitchnobody.com" target="_blank" rel="noopener" className="group flex items-center justify-between gap-2 font-semibold">
                      <span className="group-hover:underline group-hover:underline-offset-4">glitchnobody/labs</span>
                      <Icon icon={arrowUpRight} className="size-4 shrink-0 text-[var(--fg-3)] transition-colors group-hover:text-[var(--fg)]" aria-hidden="true" />
                    </a>
                    <p className="mt-0.5 text-[15px] text-[var(--fg-3)]">Experiments on UI, tools and more.</p>
                  </div>
                </li>
              </ul>
            </aside>
            {/* project placeholders: one column on phones; from 768px a 3-column grid where each row pairs a one-third
                tile with a two-thirds one, alternating sides. The wide tile is 4:3 and sets the row's height */}
            <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
              {Array.from({ length: 6 }, (_, i) => {
                const cls = `project aspect-[4/3] ${i % 4 === 1 || i % 4 === 2 ? 'md:col-span-2' : 'md:aspect-auto'}`
                const pr = PROJECTS[i] // the sixth tile stays empty until there is a sixth project
                return pr?.cover ? (
                  <ProjectCover key={i} project={pr} className={cls} />
                ) : pr ? (
                  <Link key={i} to="/work/$project" params={{ project: pr.slug }} className={`${cls} project-link`}>
                    {pr.title}
                  </Link>
                ) : (
                  <div key={i} className={cls} />
                )
              })}
            </div>
          </div>
        </div>
      </section>
      <ContactDialog />
    </main>
  )
}
