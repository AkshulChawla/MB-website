import { useState } from 'react'

const LOGO_SRC = '/assets/market-blueprints-logo.png'

type LogoProps = {
  /**
   * Tailwind classes controlling the rendered size (height), e.g. "h-12".
   * Width is always auto so the original aspect ratio is preserved.
   */
  className?: string
}

/**
 * Brand logo. Renders the final logo asset from
 * `public/assets/market-blueprints-logo.png` at its original aspect ratio.
 * Falls back to a typographic wordmark only if the asset fails to load.
 */
export default function Logo({ className = 'h-10' }: LogoProps) {
  const [imageMissing, setImageMissing] = useState(false)

  if (imageMissing) {
    return (
      <span className="inline-flex items-baseline gap-1 font-display text-lg font-semibold tracking-tight text-foreground">
        Market<span className="text-accent">Blueprints</span>
      </span>
    )
  }

  return (
    <img
      src={LOGO_SRC}
      alt="Market Blueprints — Learn. Plan. Execute."
      className={`w-auto select-none ${className}`}
      draggable={false}
      onError={() => setImageMissing(true)}
    />
  )
}
