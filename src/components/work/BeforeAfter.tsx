import { useEffect, useRef } from 'react'

// Two same-size images split by a horizontal bar: the new UI ("after") comes down over the old one from the top.
// The sweep starts once the box is well on screen and trails the scroll a little, so the change is seen happening.
// The bar can also be grabbed (mouse anywhere, touch on the knob, or arrow keys); once grabbed it stays put until
// the box leaves the screen. Touch only grabs the knob so a swipe still scrolls the page.
const START = 0.5 // the sweep begins when the box top reaches half way down the screen
const EASE = 0.06 // share of the remaining distance covered each frame (the trailing delay)

export default function BeforeAfter({ before, after, alt }: { before: string; after: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null)
  const handle = useRef<HTMLDivElement>(null)
  const grabbed = useRef(false)
  const pos = useRef(0) // shown, 0-100
  const target = useRef(0)

  const paint = () => {
    const p = pos.current
    box.current!.style.setProperty('--pos', `${p}%`)
    box.current!.dataset.edge = String(p < 0.5 || p > 99.5) // the bar is hidden while it sits on an edge
    box.current!.dataset.at = p < 0.5 ? 'start' : p > 99.5 ? 'end' : '' // a tag hides when its image is fully covered
    handle.current!.setAttribute('aria-valuenow', String(Math.round(p)))
  }

  useEffect(() => {
    const el = box.current!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const tick = () => {
      raf = 0
      const d = target.current - pos.current
      pos.current = Math.abs(d) < 0.05 ? target.current : pos.current + d * (still ? 1 : EASE)
      paint()
      if (pos.current !== target.current) raf = requestAnimationFrame(tick)
    }
    const onScroll = () => {
      const r = el.getBoundingClientRect()
      if (r.bottom < 0 || r.top > innerHeight) grabbed.current = false
      if (grabbed.current) return
      target.current = Math.round(Math.min(1, Math.max(0, (innerHeight * START - r.top) / (r.height * 0.7))) * 1000) / 10
      raf ||= requestAnimationFrame(tick)
    }
    if (still) {
      target.current = pos.current = 50
      paint()
      return
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const set = (p: number) => {
    grabbed.current = true
    target.current = pos.current = Math.min(100, Math.max(0, p))
    paint()
  }
  const move = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect()
    set(((e.clientY - r.top) / r.height) * 100)
  }

  return (
    <div
      ref={box}
      className="compare"
      data-edge="true"
      data-at="start"
      style={{ '--pos': '0%' } as React.CSSProperties}
      onPointerDown={(e) => {
        if (e.pointerType === 'touch' && e.target !== handle.current) return
        e.currentTarget.setPointerCapture(e.pointerId)
        move(e)
      }}
      onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && move(e)}
    >
      <img src={before} alt={alt} loading="lazy" decoding="async" draggable={false} />
      <img className="compare-after" src={after} alt="" aria-hidden="true" loading="lazy" decoding="async" draggable={false} />
      <span className="compare-tag" data-side="after">After</span>
      <span className="compare-tag" data-side="before">Before</span>
      <div
        ref={handle}
        className="compare-handle"
        role="slider"
        tabIndex={0}
        aria-label="Before and after"
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        onKeyDown={(e) => {
          const d = e.key === 'ArrowUp' ? -5 : e.key === 'ArrowDown' ? 5 : 0
          if (!d) return
          e.preventDefault()
          set(pos.current + d)
        }}
      />
    </div>
  )
}
