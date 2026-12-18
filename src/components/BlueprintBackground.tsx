type BlueprintBackgroundProps = {
  className?: string
}

/**
 * Very faint structural grid. Absolutely positioned — parent must be `relative`.
 * Kept quiet so it reads as texture, not decoration.
 */
export default function BlueprintBackground({ className = '' }: BlueprintBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage: `
          linear-gradient(rgb(255 215 0 / 4%) 1px, transparent 1px),
          linear-gradient(90deg, rgb(255 215 0 / 4%) 1px, transparent 1px)
        `,
        backgroundSize: '72px 72px',
        maskImage: 'radial-gradient(ellipse 75% 60% at 50% 30%, black 20%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 75% 60% at 50% 30%, black 20%, transparent 100%)',
      }}
    />
  )
}
