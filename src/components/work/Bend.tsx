import type { CSSProperties, ReactNode } from 'react'

// CSS can only tilt a flat card, so a card in a home row is cut into upright slices, each showing its part of the
// same face; ProjectRow.tsx puts every slice at its own angle, and together they curve.
const SLICES = 8

export const bendStyle = (ratio: string) => ({ '--r': ratio, '--n': SLICES }) as CSSProperties

export default function Bend({ children }: { children: ReactNode }) {
  return Array.from({ length: SLICES }, (_, i) => (
    <span key={i} className="slice" style={{ '--i': i } as CSSProperties} aria-hidden={i > 0 || undefined}>
      <span className="face">{children}</span>
    </span>
  ))
}
