import { useState } from 'react'

const LOGO_SRC = '/assets/market-blueprints-mark.jpg'

type LogoProps = {
  /**
   * Tailwind classes controlling the monogram size (height), e.g. "h-12".
   * Width stays auto so the asset is never stretched.
   */
  className?: string
  /** Show the wordmark beside the monogram. */
  wordmark?: boolean
  /** Hide the tagline under the wordmark. */
  compact?: boolean
}

/**
 * Brand lockup. The monogram is the supplied logo asset, shown at its
 * original aspect ratio. The wordmark is set in type beside it because
 * the new mark does not include the name.
 */
export default function Logo({
  className = 'h-10',
  wordmark = true,
  compact = false,
}: LogoProps) {
  const [imageMissing, setImageMissing] = useState(false)

  const name = (
    <span className={`flex flex-col ${compact ? '' : 'gap-1'}`}>
      <span className="font-display text-[15px] font-semibold leading-none tracking-tight text-foreground sm:text-base">
        Market Blueprints
      </span>
      {!compact && (
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-faint">
          Learn. Plan. Execute.
        </span>
      )}
    </span>
  )

  if (imageMissing) {
    return name
  }

  return (
    <span className="inline-flex items-center gap-2.5">
      <span className={`relative grid aspect-square shrink-0 place-items-center overflow-hidden ${className}`}>
        <img
          src={LOGO_SRC}
          alt={wordmark ? '' : 'Market Blueprints'}
          className="h-[132%] w-[132%] max-w-none object-cover"
          draggable={false}
          onError={() => setImageMissing(true)}
        />
      </span>
      {wordmark && name}
    </span>
  )
}
