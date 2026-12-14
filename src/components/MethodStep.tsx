import type { CSSProperties } from 'react'
import Card from './Card'

type MethodStepProps = {
  number: string
  title: string
  description: string
  /** REVIEW endpoint — swaps the cyan accents for gold. */
  gold?: boolean
  isFirst?: boolean
  isLast?: boolean
  /** The connector after this step leads into the gold endpoint. */
  connectsToGold?: boolean
  className?: string
  style?: CSSProperties
}

/**
 * One step of the Market Blueprint Method. Renders its own connector
 * segments: vertical on mobile (stacked), horizontal on md+ (four-across).
 * Hover state is driven by `group` on the root so the node and number
 * brighten together with the card.
 */
export default function MethodStep({
  number,
  title,
  description,
  gold = false,
  isFirst = false,
  isLast = false,
  connectsToGold = false,
  className = '',
  style,
}: MethodStepProps) {
  const node = gold
    ? 'border-gold/60 group-hover:border-gold group-hover:bg-gold/15'
    : 'border-accent/60 group-hover:border-accent group-hover:bg-accent/15'
  const num = gold
    ? 'text-gold/75 group-hover:text-gold'
    : 'text-accent/75 group-hover:text-accent'
  const cardHover = gold ? 'group-hover:border-gold/35' : 'group-hover:border-accent/35'

  return (
    <li
      className={`group relative flex items-start gap-4 md:flex-col md:items-stretch md:gap-0 ${className}`}
      style={style}
    >
      {/* Connector: vertical segments on mobile, drawn through the node */}
      {!isFirst && (
        <span
          aria-hidden="true"
          className={`absolute left-4 top-0 h-[26px] w-px md:hidden ${gold ? 'bg-gold/35' : 'bg-accent/25'}`}
        />
      )}
      {!isLast && (
        <span
          aria-hidden="true"
          className={`absolute -bottom-9 left-4 top-[42px] w-px md:hidden ${
            connectsToGold ? 'bg-gradient-to-b from-accent/25 to-gold/35' : 'bg-accent/25'
          }`}
        />
      )}

      {/* Connector: horizontal segment to the next node on md+ */}
      {!isLast && (
        <span
          aria-hidden="true"
          className={`absolute left-1/2 top-4 hidden h-px w-[calc(100%+1rem)] md:block lg:w-[calc(100%+1.5rem)] ${
            connectsToGold ? 'bg-gradient-to-r from-accent/30 to-gold/45' : 'bg-accent/30'
          }`}
        />
      )}

      {/* Geometric node sitting on the connecting line */}
      <div className="relative z-10 flex w-8 shrink-0 justify-center pt-7 md:h-8 md:w-auto md:items-center md:pt-0">
        <span
          aria-hidden="true"
          className={`h-3 w-3 rotate-45 border bg-surface transition-colors duration-200 ${node}`}
        />
      </div>

      <Card
        className={`min-w-0 flex-1 transition-all duration-200 group-hover:-translate-y-1 md:mt-5 lg:p-7 ${cardHover}`}
      >
        <div className="flex items-center gap-3">
          <span className={`font-mono text-sm font-medium transition-colors duration-200 ${num}`}>
            {number}
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </div>
        <h3 className="mt-4 text-lg font-semibold uppercase tracking-[0.06em] md:text-[15px] lg:text-xl">
          {title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{description}</p>
      </Card>
    </li>
  )
}
