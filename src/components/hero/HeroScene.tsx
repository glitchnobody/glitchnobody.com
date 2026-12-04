import { useEffect, useRef, useState } from 'react'

export type Stage = 'loading' | 'wire' | 'reveal' | 'done'

/** Seconds the colour wipe takes when coming back to the page; index.tsx eases the camera over the same time. */
export const RETURN_WIPE = 1.1

// The 3D scene (PixiJS 3D) is imported inside the effect so it stays out of the SSR bundle and the
// first-paint chunk.
//
// Sequence: the count runs 0-75% while the scene loads. At 75% the wireframe fades in under the
// count (stage 'wire'); the count then follows the intro clock to 100% and disappears just
// before the colour wipe starts. The heading sweeps in as the wipe reaches the sky.
export default function HeroScene({ onStage, scroll }: { onStage: (stage: Stage) => void; scroll: { smooth: number } }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const [state, setState] = useState<'loading' | 'wire' | 'ready' | 'failed'>('loading')

  useEffect(() => {
    let dead = false
    let handle: { start: () => void; count: () => number; dispose: () => void } | null = null
    let target = 0 // real loading progress, mapped onto 0-75
    let shown = 0 // what the counter shows: it trails the real progress
    let started = false
    let done = false
    let last = performance.now()
    // The intro plays once per page load. `data-intro="skip"` on <html> is set once it has played, or before first
    // paint on a back/forward load (__root.tsx); the loader is hidden and the scene comes in as
    // the wireframe, then wipes to colour (scene.ts, returnWipe).
    const skip = document.documentElement.dataset.intro === 'skip'

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!started) {
        // at most 60% a second, so the count can be read even when everything is cached
        shown = Math.min(target, shown + 60 * dt)
        if ((skip || shown >= 75) && handle) {
          started = true
          setState('wire')
          handle.start()
        }
      } else {
        shown = handle!.count()
        if (shown >= 100 && !done) {
          done = true
          setState('ready')
        }
      }
      if (counter.current) counter.current.textContent = `${Math.floor(shown)}%`
      if (!done) raf = requestAnimationFrame(tick) // the loader's job ends at 100% (or on failure)
    }
    let raf = requestAnimationFrame(tick)

    // Started a task later: StrictMode's throwaway first mount (dev) is cleaned up before it, so only one scene is
    // ever built, instead of two competing for the main thread.
    const kick = setTimeout(() => {
      // The SSR branch is constant-folded away, which keeps pixi.js out of the Worker bundle.
      ;(import.meta.env.SSR ? Promise.reject(new Error('client only')) : import('./scene'))
        .then((m) => {
          target = 25 // the code is in; the model downloads from here
          return m.createHero(canvas.current!, {
            onProgress: (p) => (target = Math.max(target, 25 + 50 * p)),
            // the intro counts as played once the heading comes in (which is also when the header opens)
            onStage: (s) => {
              if (s !== 'wire') document.documentElement.dataset.intro = 'skip'
              onStage(s)
            },
            scroll,
            returnWipe: skip ? RETURN_WIPE : undefined,
          })
        })
        .then((h) => (dead ? h.dispose() : (handle = h)))
        .catch((err) => {
          console.error('Hero scene failed, showing the poster instead', err)
          done = true
          setState('failed')
          onStage('done')
        })
    })
    return () => {
      dead = true
      clearTimeout(kick)
      cancelAnimationFrame(raf)
      handle?.dispose()
    }
  }, [onStage, scroll])

  return (
    <div
      className="hero"
      data-state={state}
      role="img"
      aria-label="A stack of old computer monitors on a black desk in a grassy valley. The screens read: make products feel amazing."
    >
      <canvas ref={canvas} aria-hidden="true" />
      {/* Server-rendered, so it paints before any script loads. */}
      <div className="hero-loader" role="status">
        <span className="hero-loader-count" ref={counter} aria-hidden="true">
          0%
        </span>
        <span className="sr-only">Loading</span>
      </div>
    </div>
  )
}
