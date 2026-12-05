import { useEffect, useState } from 'react'
import { Icon } from '@iconify/react'
import { Link } from '@tanstack/react-router'
import type { Box, Project } from '../../work/projects'
import { arrowUpRight, back } from '../icons'
import MediaBox from './MediaBox'

const Row = ({ row, nums }: { row: Box[]; nums: number[] }) => (
  <div className="grid gap-4 sm:gap-6 sm:[grid-template-columns:var(--cols)]" style={{ '--cols': row.map((b) => `${b.w ?? 1}fr`).join(' ') } as React.CSSProperties}>
    {row.map((b, i) => (
      <MediaBox key={i} n={nums[i]} {...b} />
    ))}
  </div>
)

export default function CaseStudy({ project: p }: { project: Project }) {
  const [active, setActive] = useState('intro')
  const index = [{ id: 'intro', name: 'Intro' }, ...p.sections.map((s) => ({ id: s.id, name: s.label ?? s.heading }))]

  // A page load that starts on a case study skips the home intro: Home links land on #projects, and the intro
  // (which runs from the top with scroll locked) would never finish there and leave the page locked.
  useEffect(() => {
    document.documentElement.dataset.intro = 'skip'
  }, [])

  // the section whose top has passed the upper part of the screen is the current one
  useEffect(() => {
    const els = index.map((s) => document.getElementById(s.id)!)
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-35% 0px -60% 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [p.slug])

  // box numbers run down the page: 1 logo, 2 hero, then each section in order (computed up front so a
  // double render cannot skip numbers)
  let count = 2
  const nums = p.sections.map((s) => s.media.map((row) => row.map(() => ++count)))

  return (
    <div className="pb-32 pt-28 sm:pt-36">
      {/* from 1280px a fixed left column; below that the back link sits at the top of the page */}
      <aside className="case-index">
        <Link to="/" hash="projects" className="case-back">
          <Icon icon={back} className="size-4" aria-hidden="true" /> Home
        </Link>
        <ul>
          {index.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} data-active={active === s.id}>
                {s.name}
              </a>
            </li>
          ))}
        </ul>
      </aside>

      <article className="mx-auto w-[min(100%-2*var(--gutter),930px)]">
        <Link to="/" hash="projects" className="case-back case-back-inline mb-8">
          <Icon icon={back} className="size-4" aria-hidden="true" /> Home
        </Link>

        <section id="intro" className="scroll-mt-32">
          <MediaBox n={1} ratio="1" className="w-16" src={p.logo} mock="cover" alt={`${p.title} logo`} />
          <div className="mt-16 grid gap-10 sm:mt-20 sm:grid-cols-[minmax(0,1fr)_240px] sm:gap-16">
            <div>
              <h1 className="text-[1.375rem] font-medium tracking-tight">{p.title}</h1>
              <div className="mt-6 max-w-[48ch] space-y-5 text-[1.0625rem] leading-[1.7] text-[var(--fg-2)]">
                {p.summary.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </div>
              {p.links.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                  {p.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener" className="text-link inline-flex items-center gap-1">
                        {l.label}
                        <Icon icon={arrowUpRight} className="size-4" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <h2 className="text-[1.0625rem] font-medium">Team</h2>
              <ul className="mt-4 space-y-1 text-[1.0625rem] text-[var(--fg-2)]">
                {p.team.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="mt-6 text-[1.0625rem] text-[var(--fg-2)]">{p.year}</p>
            </div>
          </div>
          <div className="mt-16 sm:mt-20">
            <MediaBox n={2} {...p.hero} />
          </div>
        </section>

        {p.sections.map((s, si) => (
          <section key={s.id} id={s.id} className="mt-28 scroll-mt-32 sm:mt-40">
            {s.label && <p className="text-[1.0625rem] text-[var(--fg-3)]">{s.label}</p>}
            <h2 className="mt-3 text-[1.375rem] font-medium tracking-tight">{s.heading}</h2>
            <div className="mt-4 max-w-[55ch] space-y-4 text-[1.0625rem] leading-[1.7] text-[var(--fg-3)]">
              {s.body.map((t, i) => (
                <p key={i}>{t}</p>
              ))}
            </div>
            <div className="mt-10 space-y-4 sm:space-y-6">
              {s.media.map((row, i) => (
                <Row key={i} row={row} nums={nums[si][i]} />
              ))}
            </div>
          </section>
        ))}
      </article>
    </div>
  )
}
