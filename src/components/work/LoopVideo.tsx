import { useEffect, useRef } from 'react'

// A silent looping clip that plays inline on every phone, iOS included. iOS only autoplays a video that is muted and
// inline, and React leaves `muted` out of the server HTML, so it is set on the element and play() is called here.
// Low Power Mode on iOS still blocks autoplay; then the poster shows and the play-button overlay is hidden in CSS.
export default function LoopVideo({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current!
    v.muted = true
    v.defaultMuted = true
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return void v.pause()
    v.play().catch(() => {})
  }, [])
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      disablePictureInPicture
      disableRemotePlayback
      controls={false}
    />
  )
}
