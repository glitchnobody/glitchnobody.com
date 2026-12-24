import { useLayoutEffect, useRef } from 'react'
import { Link } from '@tanstack/react-router'
import { Icon } from '@iconify/react'
import type { Project } from '../../work/projects'
import { arrowUpRight } from '../icons'
import HomeCards from './HomeCards'
import ProjectCover from './ProjectCover'

// A project on the home page (after teki.gg): its name, what I did on it, and an endless row of its cover and
// the cards in HomeCards.tsx. The row lies on the outside of a wide cylinder: the first card faces you, the others curve away (Bend.tsx).
// It loops forever forwards and stops at the cover backwards.
// The vanishing point leans towards the middle of the screen, so the far ends tilt a little as the page scrolls.

const GAP = 20
const RADIUS = 2.1 // cylinder radius and camera distance, in row widths
const CAMERA = 1.42
const TILT = 0.2 // how far the vanishing point follows the middle of the screen; more swings the far cards past "Read more"
const HORIZON = 0.88 // radians; cards past this are off the visible side
const FRICTION = 5.2 // per second, after a drag is let go

// where each row was left, so coming back from a case study shows it as it was
const left = new Map<string, number>()

const mod = (a: number, n: number) => ((a % n) + n) % n

export default function ProjectRow({ project: p }: { project: Project }) {
  const row = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = row.current!
    const cards = [...el.children] as HTMLElement[]
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let offset = left.get(p.slug) ?? 0
    let seenOnce = false
    let velocity = 0 // px per ms
    let raf = 0
    let id = -1 // the pointer that is down on the row
    let last = 0
    let widths: number[] = []
    let starts: number[] = []
    let loop = 1
    let view = 0
    let anchor = 0 // the middle of the first card: the point of the cylinder nearest to you

    const measure = () => {
      view = el.clientWidth
      loop = 0
      widths = cards.map((c) => c.offsetWidth)
      starts = widths.map((w) => (loop += w + GAP) - w - GAP)
      anchor = parseFloat(getComputedStyle(el).paddingLeft) + widths[0] / 2
      el.dataset.placed = ''
      draw(true)
    }

    // off-screen rows are only placed when measured, so they are already in position when they scroll into view
    const draw = (force = false) => {
      const box = el.getBoundingClientRect()
      const onScreen = box.bottom >= 0 && box.top <= innerHeight
      if (!onScreen && !force) return
      if (onScreen && !seenOnce) {
        seenOnce = true
        // the row is on screen: load the screenshots still round the corner (not the other theme's)
        el.querySelectorAll('img').forEach((i) => i.offsetParent && (i.loading = 'eager'))
      }
      const base = Math.max(view - anchor, anchor, widths[0] * 1.2)
      const R = RADIUS * base
      // the vanishing point, from the top of the cards. Each slice carries the perspective itself, so the browser
      // paints them in order and never has to sort neighbours by depth
      const y = box.height / 2 + (innerHeight / 2 - box.top - box.height / 2) * TILT - cards[0].offsetTop
      const eye = `translate(${anchor}px, ${y}px) perspective(${CAMERA * base}px)`
      // shortcut: each card is drawn once, so a window wider than about 2900px can show the end of the shortest row; draw copies if that matters
      const before = anchor * 1.4 + Math.max(...widths)
      cards.forEach((c, i) => {
        const w = widths[i]
        const first = starts[i] + w / 2 - offset - widths[0] / 2 // where its first lap puts it; there is no lap before that
        const s = Math.max(first, mod(first + before, loop) - before)
        const seen = Math.abs(s) - w / 2 < HORIZON * R
        c.style.visibility = seen ? '' : 'hidden'
        if (!seen) return
        const slices = c.children as HTMLCollectionOf<HTMLElement>
        const width = w / slices.length
        for (let k = 0; k < slices.length; k++) {
          const a = (s - w / 2 + (k + 0.5) * width) / R
          slices[k].style.transform = `${eye} translate3d(${R * Math.sin(a)}px, ${-y}px, ${R * (Math.cos(a) - 1)}px) rotateY(${a}rad) translateX(${-width / 2}px)`
        }
      })
    }

    const run = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }
    // `give` lets a finger pull a little past the cover; tick() springs it back
    const shift = (d: number, give = 0) => {
      const to = offset + d
      offset = to >= 0 ? to : give && offset + d * give
      left.set(p.slug, Math.max(0, offset))
    }
    const tick = (now: number) => {
      raf = 0
      const dt = Math.min(50, now - (last || now))
      last = now
      if (velocity) {
        shift(velocity * dt)
        velocity *= Math.exp((-FRICTION * dt) / 1000)
        if (Math.abs(velocity) < 0.02 || (velocity < 0 && !offset)) velocity = 0
      } else if (offset < 0 && id < 0) offset = still || offset > -0.5 ? 0 : offset * Math.exp((-11 * dt) / 1000)
      draw()
      if (velocity || (offset < 0 && id < 0)) run()
      else last = 0
    }
    const move = (d: number) => {
      shift(d)
      run()
    }

    // sideways wheel or trackpad; the page keeps vertical scrolling
    const onWheel = (e: WheelEvent) => {
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0
      if (!d) return
      e.preventDefault()
      velocity = 0
      move(d * (e.deltaMode ? 16 : 1))
    }
    // drag: starts after 6px, so a click on the cover still opens it
    let dragging = false
    let x = 0
    let time = 0
    const onDown = (e: PointerEvent) => {
      if (e.button) return
      id = e.pointerId
      x = e.clientX
      dragging = false
      velocity = 0
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== id) return
      const d = x - e.clientX
      if (!dragging) {
        if (Math.abs(d) < 6) return
        dragging = true
        el.setPointerCapture(id)
      } else {
        velocity = velocity * 0.5 + (d / Math.max(1, e.timeStamp - time)) * 0.5
        shift(d, e.pointerType === 'touch' ? 0.3 : 0)
        draw()
      }
      x = e.clientX
      time = e.timeStamp
    }
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== id) return
      id = -1
      if (still || !dragging || e.timeStamp - time > 80 || offset < 0) velocity = 0
      if (velocity || offset < 0) run()
    }
    const onClick = (e: MouseEvent) => {
      if (!dragging) return
      dragging = false
      e.preventDefault()
      e.stopPropagation()
    }
    const onKey = (e: KeyboardEvent) => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
      if (!d) return
      e.preventDefault()
      if (still) move(d * 300)
      else {
        velocity = d * 1.6
        run()
      }
    }

    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    const off = new AbortController()
    const { signal } = off
    addEventListener('scroll', () => draw(), { passive: true, signal })
    el.addEventListener('wheel', onWheel, { passive: false, signal })
    el.addEventListener('pointerdown', onDown, { signal })
    el.addEventListener('pointermove', onMove, { signal })
    el.addEventListener('pointerup', onUp, { signal })
    el.addEventListener('pointercancel', onUp, { signal })
    el.addEventListener('click', onClick, { capture: true, signal })
    el.addEventListener('keydown', onKey, { signal })
    return () => {
      off.abort()
      ro.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [p.slug])

  return (
    <section>
      <div className="row-head">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold tracking-tight">{p.title}</h2>
          <Link to="/work/$project" params={{ project: p.slug }} className="row-more" aria-label={`Read more about ${p.title}`}>
            Read more
            <Icon icon={arrowUpRight} aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-1.5 max-w-[62ch] text-[15px] leading-normal text-pretty text-[var(--fg-3)]">{p.did}</p>
      </div>
      <div ref={row} className="row" role="region" aria-roledescription="carousel" aria-label={`${p.title} images`} tabIndex={0}>
        {p.cover && <ProjectCover project={p} />}
        <HomeCards project={p} />
      </div>
    </section>
  )
}
