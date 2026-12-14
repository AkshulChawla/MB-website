import type { CSSProperties } from 'react'
import Card from './Card'

type LearningStageProps = {
  number: string
  title: string
  /** Short one-line summary shown above the description. */
  lead: string
  description: string
  /** Zero-based position in the journey — drives layout + connectors. */
  index: number
  total: number
  className?: string
  style?: CSSProperties
}

/**
 * One stage of the Learning Journey timeline. Renders its own connector
 * segments for each breakpoint:
 *
 * - base:  vertical path — node rail on the left, card on the right
 * - md:    two rows (3 + 2), node on top, card below, with a dashed
 *          continuation stub linking row one to row two
 * - lg:    horizontal zig-zag — cards alternate above/below a central
 *          progression line (parent grid rows shared via subgrid)
 *
 * Hover is driven by `group` on the root so the node, number, and card
 * border brighten together.
 */
export default function LearningStage({
  number,
  title,
  lead,
  description,
  index,
  total,
  className = '',
  style,
}: LearningStageProps) {
  const isFirst = index === 0
  const isLast = index === total - 1
  /** Completion endpoint — swaps the cyan accents for gold. */
  const gold = isLast
  /** The connector after this stage leads into the gold endpoint. */
  const connectsToGold = index === total - 2
  /** lg zig-zag: even stages sit above the line, odd stages below. */
  const above = index % 2 === 0
  /** md two-row layout (3 + 2): stage 03 ends row one, stage 04 starts row two. */
  const endsMdRow = index === 2
  const startsMdRow = index === 3

  const node = gold
    ? 'border-gold/60 group-hover:border-gold group-hover:bg-gold/15'
    : 'border-accent/60 group-hover:border-accent group-hover:bg-accent/15'
  const num = gold
    ? 'text-gold/75 group-hover:text-gold'
    : 'text-accent/75 group-hover:text-accent'
  const cardHover = gold ? 'group-hover:border-gold/35' : 'group-hover:border-accent/35'
  const stubColor = gold ? 'bg-gold/30' : 'bg-accent/25'

  // Horizontal connector to the next node. Stage 03's connector only exists
  // on lg (at md it ends its row); every other non-final stage connects on md+.
  const showHorizontal = !isLast
  const horizontalVisibility = endsMdRow ? 'hidden lg:block' : 'hidden md:block'
  const horizontalColor = connectsToGold
    ? 'bg-gradient-to-r from-accent/30 to-gold/45'
    : 'bg-accent/30'

  return (
    <li
      className={`group relative flex items-start gap-4 md:flex-col md:items-stretch md:gap-0 lg:row-span-3 lg:grid lg:grid-rows-subgrid ${className}`}
      style={style}
    >
      {/* Connector: vertical segments on base (stacked), drawn through the node */}
      {!isFirst && (
        <span
          aria-hidden="true"
          className={`absolute left-4 top-0 h-[26px] w-px md:hidden ${gold ? 'bg-gold/35' : 'bg-accent/25'}`}
        />
      )}
      {!isLast && (
        <span
          aria-hidden="true"
          className={`absolute -bottom-9 left-4 top-[44px] w-px md:hidden ${
            connectsToGold ? 'bg-gradient-to-b from-accent/25 to-gold/35' : 'bg-accent/25'
          }`}
        />
      )}

      {/* Node cell — decorative rail the progression line runs through */}
      <div
        aria-hidden="true"
        className="relative z-10 flex w-8 shrink-0 justify-center pt-7 md:h-8 md:w-auto md:items-center md:justify-center md:pt-0 lg:row-start-2 lg:h-full"
      >
        {/* Horizontal segment to the next node (md+) */}
        {showHorizontal && (
          <span
            className={`absolute left-1/2 top-1/2 h-px w-[calc(100%+1.25rem)] ${horizontalVisibility} ${horizontalColor}`}
          />
        )}

        {/* md two-row layout: dashed continuation stub from row one into stage 04 */}
        {startsMdRow && (
          <span className="absolute bottom-full left-1/2 hidden h-14 w-0 border-l border-dashed border-accent/35 md:block lg:hidden" />
        )}

        {/* lg zig-zag: vertical stub joining the node to its card */}
        <span
          className={`absolute left-1/2 hidden w-px lg:block ${
            above ? 'bottom-1/2 top-0' : 'bottom-0 top-1/2'
          } ${stubColor}`}
        />

        {/* Geometric node sitting on the progression line */}
        <span
          className={`relative h-3.5 w-3.5 rounded-full border-2 bg-surface transition-colors duration-200 ${node}`}
        />
      </div>

      <Card
        className={`min-w-0 flex-1 transition-colors duration-200 md:mt-5 lg:mt-0 lg:p-5 ${
          above ? 'lg:row-start-1 lg:self-end' : 'lg:row-start-3 lg:self-start'
        } ${cardHover}`}
      >
        <div className="flex items-center gap-3">
          <span className={`font-mono text-sm font-medium transition-colors duration-200 ${num}`}>
            {number}
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </div>
        <h3 className="mt-4 text-lg font-semibold uppercase tracking-[0.06em] md:text-base lg:text-[15px]">
          {title}
        </h3>
        <p className="mt-2.5 text-sm font-medium leading-relaxed text-foreground/85">{lead}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      </Card>
    </li>
  )
}
