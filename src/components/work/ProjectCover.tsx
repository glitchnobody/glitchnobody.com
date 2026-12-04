import { Link } from '@tanstack/react-router'
import type { Project } from '../../work/projects'
import MoneyGlyphs from './MoneyGlyphs'

// Home-grid covers, after product OG images. Hexa: logo, name and a headline with one word in a selection box, with
// cursor tags drifting on a loop and clicking. Kili: logo, name and tagline over its money-glyph field, with the
// "Claude Code is thinking, here's a Kili ad" card at the bottom.
const cursor = <path d="M2 1l12 7-5.5 1.6L6 15z" />

export default function ProjectCover({ project: p, className }: { project: Project; className: string }) {
  const c = p.cover!
  const label = c.kind === 'kili' ? `${p.title}: ${c.tagline}` : `${p.title}: ${c.headline!.join(' ')}`
  return (
    <Link
      to="/work/$project"
      params={{ project: p.slug }}
      aria-label={label}
      className={`${className} cover`}
      data-kind={c.kind}
      style={Object.fromEntries(Object.entries(c.colors).map(([k, v]) => [`--cover-${k}`, v]))}
    >
      {c.kind === 'kili' ? (
        <>
          <MoneyGlyphs className="cover-glyphs" color={c.colors.glyph} />
          <div className="cover-in" aria-hidden="true">
            <div className="cover-brand">
              <img src={p.logo} alt="" />
              {p.title}
            </div>
            <p className="cover-tagline">{c.tagline}</p>
            <div className="kili-card">
              <div className="kili-earned">
                <small>Earned with Kili</small>
                <b>$1,137.23</b>
              </div>
              <div className="kili-win">
                <div className="kili-bar"><i /><i /><i /><span>Claude Code</span></div>
                <p className="kili-think">
                  <span>✳</span> Thinking… <em>(thinking with medium effort)</em>
                </p>
                <p className="kili-ad">
                  <img src={p.logo} alt="" /><b>[KILI AD]</b> Get paid on every AI answer.<small>Searching · 0.18s</small>
                </p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="cover-in" aria-hidden="true">
          <div className="cover-brand">
            <img src={p.logo} alt="" />
            {p.title}
          </div>
          <p className="cover-head">
            {c.headline![0]} <mark>{c.headline![1]}</mark> {c.headline![2]}
          </p>
          {['a', 'b', 'c', 'd'].map((k) => (
            <span key={k} className="cover-tag" data-k={k}>
              <span className="cover-move">
                <svg viewBox="0 0 16 16">{cursor}</svg>
                <i />
              </span>
            </span>
          ))}
        </div>
      )}
    </Link>
  )
}
