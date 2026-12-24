import { ARCHIVE } from '../../work/archive'

// Older work as a plain list. Pointing at a row (or tabbing to it) shows its cover, which follows the pointer sideways;
// touch screens have no hover, so there each row shows a small cover instead (styles.css).
export default function Archive() {
  return (
    <section id="archive" className="mt-24 scroll-mt-24 text-left sm:mt-32">
      <h2 className="text-lg font-semibold tracking-tight">Archive</h2>
      <ul
        className="archive"
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect()
          e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`)
        }}
      >
        {ARCHIVE.map((a) => (
          <li key={a.id}>
            <a href={`https://www.behance.net/gallery/${a.id}/${a.slug}`} target="_blank" rel="noopener">
              <img src={`/archive/${a.id}.webp`} alt="" width={640} height={501} loading="lazy" decoding="async" />
              <span>{a.title}</span>
              <time dateTime={a.year}>{a.year}</time>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
