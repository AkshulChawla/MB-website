type BlueprintBackgroundProps = {
  className?: string
}

/**
 * Subtle blueprint-style grid for hero or feature sections.
 * Absolutely positioned — parent must be `relative`. Faded with a radial
 * mask so it never dominates the content. Use sparingly.
 */
export default function BlueprintBackground({ className = '' }: BlueprintBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage: `
          linear-gradient(rgb(255 255 255 / 3.5%) 1px, transparent 1px),
          linear-gradient(90deg, rgb(255 255 255 / 3.5%) 1px, transparent 1px)
        `,
        backgroundSize: '48px 48px',
        maskImage: 'radial-gradient(ellipse 80% 65% at 50% 35%, black 30%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 65% at 50% 35%, black 30%, transparent 100%)',
      }}
    />
  )
}
