import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import type { Project } from '../../work/projects'
import Bend, { bendStyle } from './Bend'

// Home-page covers: a flat brand colour, the name, and one drawing of what the product does. Hover plays it.
const bar = (x: number, y: number, w: number) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={34} rx={17} />

const ART: Record<string, ReactNode> = {
  // a roster: one shift moves into the open slot
  'hexa-shifts': (
    <svg viewBox="0 0 300 178" className="cover-bleed">
      <g fill="#fff" opacity="0.16">
        {[bar(-80, 0, 150), bar(82, 0, 110), bar(204, 0, 180), bar(-40, 48, 96), bar(68, 48, 190), bar(270, 48, 120), bar(-120, 96, 162), bar(-60, 144, 200), bar(152, 144, 90), bar(254, 144, 140)]}
      </g>
      <rect x="183" y="97" width="98" height="32" rx="16" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="5 5" />
      <rect x="54" y="96" width="100" height="34" rx="17" fill="#fff" className="cover-shift" />
    </svg>
  ),
  // a switch to play with
  labs: (
    <svg viewBox="0 0 220 120">
      <rect width="220" height="120" rx="60" fill="#0d0d0d" />
      <g className="cover-knob">
        <circle cx="60" cy="60" r="50" fill="#eee" />
        <image href="/work/labs/logo.svg" x="20" y="20" width="80" height="80" />
      </g>
    </svg>
  ),
  // Kili's mark as the agent's thinking loader
  kili: (
    <svg viewBox="0 0 208 208">
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={(i % 3) * 74} y={Math.floor(i / 3) * 74} width="60" height="60" rx="9" fill={i === 2 ? '#23be70' : '#d1d1d1'} className="cover-cell" style={{ animationDelay: `${((i % 3) + Math.floor(i / 3)) * 160}ms` }} />
      ))}
    </svg>
  ),
  // the mascot, saying a scribble (its logo sits on the same lime, so the crop is seamless)
  scribble: (
    <svg viewBox="0 0 220 172">
      <svg x="6" y="8" width="146" height="172" viewBox="8 6.6 16.2 19.1">
        <image href="/work/scribble/logo.svg" width="32" height="32" />
      </svg>
      <path d="M142 0h54a24 24 0 0 1 24 24v26a24 24 0 0 1-24 24h-38l-22 18v-20a24 24 0 0 1-18-22v-26a24 24 0 0 1 24-24z" fill="#14180a" />
      <path d="M136 42c6-18 16-20 15-4s6 14 12-2s12-14 11 0s6 12 12-1s10-9 17 0" pathLength="1" fill="none" stroke="#cbf36c" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className="cover-cite" />
    </svg>
  ),
  // the mark, built up a layer at a time
  buidlerstribe: (
    <svg viewBox="62 86 388 312">
      <clipPath id="cover-buidl">
        <path d="M289.46 87.29C285.04 86.44 280.5 86 275.91 86H233.88C208.51 86 185.01 99.41 172.05 121.28L73.2 288.05C47.84 330.85 72.45 383.8 117.52 394.9L289.46 87.29ZM166.11 397H375.96C431.9 397 466.43 335.78 437.6 287.72L337.55 120.95C334.71 116.22 331.38 111.89 327.64 108.01L166.11 397Z" />
      </clipPath>
      <g clipPath="url(#cover-buidl)" fill="#fff">
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x="50" y={86 + i * 63.5} width="410" height="58" opacity={i < 2 ? 0.3 : 1} className="cover-layer" style={{ transitionDelay: `${(1 - i) * 90}ms` }} />
        ))}
      </g>
    </svg>
  ),
}

export default function ProjectCover({ project: p }: { project: Project }) {
  return (
    <Link draggable={false} to="/work/$project" params={{ project: p.slug }} className="bend" style={bendStyle('4 / 3')}>
      <Bend>
        <span className="cover" style={{ background: p.cover!.bg, color: p.cover!.fg }}>
          <span className="cover-art" aria-hidden="true">{ART[p.slug]}</span>
          <span className="cover-name">{p.title}</span>
        </span>
      </Bend>
    </Link>
  )
}
