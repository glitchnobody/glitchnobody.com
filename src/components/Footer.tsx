import { Icon } from '@iconify/react'
import { BEHANCE } from '../work/archive'
import { CONTACT_EMAIL } from './contact'
import { behance, instagram, linkedin, xLogo } from './icons'

// the profile card shows these too
export const SOCIALS = [
  { href: 'https://x.com/glitchnobody', label: 'X', icon: xLogo },
  { href: 'https://www.linkedin.com/in/glitchnobody', label: 'LinkedIn', icon: linkedin },
  { href: 'https://www.instagram.com/glitch.nobody', label: 'Instagram', icon: instagram },
]

export default function Footer() {
  return (
    <footer className="footer">
      <h2 className="text-[clamp(2rem,5vw,4rem)] leading-[1.05] font-semibold tracking-tight text-balance">Have something in mind? Let’s make it.</h2>
      <a href={`mailto:${CONTACT_EMAIL}`} data-open="contact" className="footer-cta">
        Contact
      </a>
      <ul className="footer-socials">
        {[...SOCIALS, { href: BEHANCE, label: 'Behance', icon: behance }].map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noopener">
              <Icon icon={s.icon} aria-hidden="true" />
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
