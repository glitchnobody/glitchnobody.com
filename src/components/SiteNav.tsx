import type { Ref } from 'react'
import { Link } from '@tanstack/react-router'
import { Icon } from '@iconify/react'
import { CONTACT_EMAIL } from './contact'
import { moon, sun } from './icons'
import { toggleTheme } from './theme'

// The fixed header. On the home page it starts closed (`open={false}`) and the intro opens it by setting
// data-open through `navRef`; on every other page it is simply open.
export default function SiteNav({ navRef, open = true }: { navRef?: Ref<HTMLElement>; open?: boolean }) {
  return (
    <nav ref={navRef} data-open={String(open)} aria-label="Main" className="notch glass">
      {/* router links: going home is an in-app navigation, not a full reload that replays the intro */}
      <Link to="/" className="notch-item notch-logo" aria-label="GlitchNobody, home" />
      <div className="notch-item flex items-center gap-3.5 text-[13px] font-medium min-[420px]:gap-5 sm:gap-7">
        <Link to="/" hash="work">Work</Link>
        <Link to="/" hash="writings">Writings</Link>
        <Link to="/" hash="about">About</Link>
      </div>
      <div className="notch-item flex items-center gap-1.5">
        <button type="button" className="notch-theme" onClick={toggleTheme} aria-label="Switch colour mode">
          {/* the icon shown is picked by the theme in CSS, so it never mismatches after a reload */}
          <Icon icon={sun} className="theme-sun" aria-hidden="true" />
          <Icon icon={moon} className="theme-moon" aria-hidden="true" />
        </button>
        <a href={`mailto:${CONTACT_EMAIL}`} data-open="contact" className="notch-cta">
          Contact
        </a>
      </div>
    </nav>
  )
}
