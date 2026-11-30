// An empty image box: the big number is how the owner refers to it ("put image 3 in box 5"); the note under it
// says what to put there.
export default function MediaBox({ n, ratio, caption, note, className = '' }: { n: number; ratio: string; caption?: string; note?: string; className?: string }) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <div className="media-box" style={{ aspectRatio: ratio }}>
        <span>{n}</span>
        {note && <small>{note}</small>}
      </div>
      {caption && <figcaption className="mt-4 text-center text-[15px] text-[var(--fg-3)]">{caption}</figcaption>}
    </figure>
  )
}
