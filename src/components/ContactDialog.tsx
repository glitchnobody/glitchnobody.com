import { useEffect, useRef } from 'react'
import { Icon } from '@iconify/react'
import { arrowUpRight, check, chevronSmall, close, copy, instagram, linkedin, mail, xLogo } from './icons'
import { CONTACT_EMAIL, initContact } from './contact'

/** The "New message" composer from siddhantvij.com. Opened by anything with data-open="contact"; behaviour in contact.ts. */
export default function ContactDialog() {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => initContact(ref.current!), [])

  return (
    <dialog ref={ref} id="contact" className="contact" aria-labelledby="contact-title">
      <form method="dialog" noValidate>
        <div className="mhead">
          <Icon icon={mail} className="hico" aria-hidden="true" />
          <div className="mtxt">
            <p id="contact-title" className="title">
              New message
            </p>
          </div>
          <button type="button" className="x" data-close aria-label="Close">
            <Icon icon={close} aria-hidden="true" />
          </button>
        </div>
        <p className="msub">Drop your message, I respond quickly.</p>
        <input type="hidden" name="topic" value="contact" />
        <div className="mrow">
          <span className="k">From</span>
          <input name="email" type="email" maxLength={254} autoComplete="email" placeholder="Your email" aria-label="Your email" required />
          <input name="name" maxLength={100} autoComplete="name" placeholder="Your name" aria-label="Your name" required />
        </div>
        <div className="mrow to">
          <span className="k">To</span>
          <span className="pill">
            <Icon icon={mail} className="av" aria-hidden="true" />
            <span className="t">{CONTACT_EMAIL}</span>
            <button type="button" className="copy" data-copy={CONTACT_EMAIL} aria-label="Copy email address">
              <Icon icon={copy} className="clip" aria-hidden="true" />
              <Icon icon={check} className="check" aria-hidden="true" />
            </button>
          </span>
          <a className="client" href={`mailto:${CONTACT_EMAIL}`} title={`Opens your email app and mails ${CONTACT_EMAIL}`}>
            <span>Open in client</span>
            <Icon icon={arrowUpRight} aria-hidden="true" />
          </a>
        </div>
        <div className="mrow">
          <span className="k">Subject</span>
          <input name="subject" maxLength={150} defaultValue="Hey, saw your website, let’s connect" aria-label="Subject" required />
        </div>
        <div className="mrow">
          <span className="k">Phone</span>
          <div className="cc" data-cc>
            <input type="hidden" name="cc" defaultValue="+1" />
            <button type="button" className="cc-btn" aria-haspopup="listbox" aria-expanded="false" aria-label="Country code">
              <span className="fl" />
              <span className="dc" />
              <Icon icon={chevronSmall} className="chev" aria-hidden="true" />
            </button>
            <div className="cc-pop" hidden>
              <input
                className="cc-q"
                type="search"
                role="combobox"
                aria-controls="cc-list"
                aria-expanded="true"
                aria-autocomplete="list"
                placeholder="Search country"
                aria-label="Search country"
                autoComplete="off"
              />
              <ul id="cc-list" role="listbox" aria-label="Country code" />
            </div>
          </div>
          <input name="phone" type="tel" maxLength={20} autoComplete="tel-national" placeholder="Phone number (optional)" aria-label="Phone number (optional)" />
        </div>
        <textarea name="message" className="body" rows={8} maxLength={5000} placeholder="Write your message" aria-label="Message" required />
        <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <p className="status" role="status" />
        <div className="actions">
          <div className="social">
            <span>Or hit me up on:</span>
            <a href="https://x.com/glitchnobody" target="_blank" rel="noopener" aria-label="X">
              <Icon icon={xLogo} aria-hidden="true" />
            </a>
            <a href="https://www.linkedin.com/in/glitchnobody" target="_blank" rel="noopener" aria-label="LinkedIn">
              <Icon icon={linkedin} aria-hidden="true" />
            </a>
            <a href="https://www.instagram.com/glitch.nobody" target="_blank" rel="noopener" aria-label="Instagram">
              <Icon icon={instagram} aria-hidden="true" />
            </a>
          </div>
          <button type="submit">Send</button>
        </div>
        <div className="sent" role="status">
          <span className="ok">
            <Icon icon={check} aria-hidden="true" />
          </span>
          <p className="title">Message sent</p>
          <p className="blurb">Thanks for reaching out. I’ll reply to your email soon.</p>
        </div>
      </form>
    </dialog>
  )
}
