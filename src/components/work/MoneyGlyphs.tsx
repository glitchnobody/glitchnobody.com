import { useEffect, useRef } from 'react'

// A field of $ ₹ / . glyphs drifting on 2D noise, ported from Kili's MoneyNoiseBackground (design176/kililanding).
// The pointer leaves a short trail that brightens nearby glyphs. Draws only while on screen; one still frame with
// reduced motion. Listens on the parent so the canvas can sit under a link.
const CHARS = [' ', '.', '/', '$', '₹']
const CELL_W = 10
const CELL_H = 15
const FREQ = 0.04
const DRIFT_X = 0.012
const DRIFT_Y = 0.02
const FRAME_MS = 90
const RADIUS = 90
const TRAIL_MS = 900

const hash = (x: number, y: number) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453
  return s - Math.floor(s)
}
const noise = (x: number, y: number) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf)
  const top = hash(xi, yi) + u * (hash(xi + 1, yi) - hash(xi, yi))
  const bottom = hash(xi, yi + 1) + u * (hash(xi + 1, yi + 1) - hash(xi, yi + 1))
  return top + v * (bottom - top)
}

export default function MoneyGlyphs({ color, className }: { color: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const host = canvas.parentElement!
    const ctx = canvas.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, time = 0, timer = 0, onScreen = false
    let trail: { x: number; y: number; t: number }[] = []

    const resize = () => {
      const dpr = devicePixelRatio || 1
      w = host.clientWidth
      h = host.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const draw = () => {
      const now = performance.now()
      trail = trail.filter((p) => now - p.t < TRAIL_MS)
      ctx.clearRect(0, 0, w, h)
      ctx.font = '600 12px ui-monospace, SFMono-Regular, Menlo, monospace'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = color
      for (let row = 0; row * CELL_H < h + CELL_H; row++) {
        for (let col = 0; col * CELL_W < w + CELL_W; col++) {
          const x = col * CELL_W, y = row * CELL_H
          const n = noise(col * FREQ + time * DRIFT_X, row * FREQ + time * DRIFT_Y)
          let hover = 0
          for (const p of trail) hover = Math.max(hover, Math.max(0, 1 - Math.hypot(x - p.x, y - p.y) / RADIUS) * (1 - (now - p.t) / TRAIL_MS))
          const ambient = CHARS[Math.min(Math.floor(n * CHARS.length), CHARS.length - 1)]
          const shade = noise(col * FREQ * 0.8 + 100 - time * DRIFT_X, row * FREQ * 0.8 + 100 - time * DRIFT_Y) * 0.65 +
            noise(col * FREQ * 3.1 - 50 + time * DRIFT_X * 1.6, row * FREQ * 3.1 - 50 + time * DRIFT_Y * 1.6) * 0.35
          const a = ambient === ' ' ? 0 : 0.02 + Math.pow(shade, 1.6) * 0.65
          const b = hover * 0.85
          const alpha = Math.max(a, b)
          if (alpha <= 0.005) continue
          ctx.globalAlpha = alpha
          ctx.fillText(b > a ? CHARS[Math.min(1 + Math.floor(n * (CHARS.length - 1)), CHARS.length - 1)] : ambient, x, y)
        }
      }
      ctx.globalAlpha = 1
    }
    const loop = () => {
      time += 1
      draw()
      timer = window.setTimeout(loop, FRAME_MS)
    }
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      const last = trail[trail.length - 1]
      if (!last || performance.now() - last.t > 30) trail.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() })
    }

    resize()
    draw()
    if (still) return
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting
      clearTimeout(timer)
      if (onScreen) loop()
    })
    const ro = new ResizeObserver(() => { resize(); draw() })
    io.observe(canvas)
    ro.observe(host)
    host.addEventListener('pointermove', onMove)
    return () => {
      clearTimeout(timer)
      io.disconnect()
      ro.disconnect()
      host.removeEventListener('pointermove', onMove)
    }
  }, [color])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
