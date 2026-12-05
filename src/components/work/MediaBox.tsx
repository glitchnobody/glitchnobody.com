import type { Box } from '../../work/projects'
import BeforeAfter from './BeforeAfter'
import LoopVideo from './LoopVideo'

type Props = Pick<Box, 'ratio' | 'caption' | 'note' | 'src' | 'dark' | 'after' | 'poster' | 'mock' | 'alt'> & { n: number; className?: string }

// A box in the case study: an empty numbered placeholder ("put image 3 in box 5", the note says what to put there),
// or, once `src` is set, the image in its mockup.
export default function MediaBox({ n, ratio, caption, note, src, dark, after, poster, mock = 'browser', alt = '', className = '' }: Props) {
  // with a dark variant both are rendered and CSS shows the one for the site's theme
  const img = dark ? (
    <>
      <img src={src} alt={alt} loading="lazy" decoding="async" className="only-light" />
      <img src={dark} alt={alt} loading="lazy" decoding="async" className="only-dark" />
    </>
  ) : (
    <img src={src} alt={alt} loading="lazy" decoding="async" />
  )
  return (
    <figure className={`min-w-0 ${className}`}>
      <div className="media-box" style={{ aspectRatio: ratio }} data-mock={src ? mock : undefined}>
        {!src ? (
          <>
            <span>{n}</span>
            {note && <small>{note}</small>}
          </>
        ) : mock === 'video' ? (
          <LoopVideo src={src} poster={poster} label={alt} />
        ) : mock === 'compare' && after ? (
          <BeforeAfter before={src} after={after} alt={alt} />
        ) : mock.startsWith('browser') ? (
          <div className="mock-window">
            <i aria-hidden="true" />
            {img}
          </div>
        ) : mock === 'phone' ? (
          <div className="mock-phone">{img}</div>
        ) : (
          img
        )}
      </div>
      {caption && <figcaption className="mt-4 text-center text-[15px] text-[var(--fg-3)]">{caption}</figcaption>}
    </figure>
  )
}
