import type { CSSProperties } from 'react'

type FAQItemProps = {
  /** Unique id base for this item — used for aria-controls / aria-labelledby wiring. */
  id: string
  number: string
  question: string
  /** Answer copy as one or more paragraphs. */
  answer: string[]
  open: boolean
  onToggle: () => void
  className?: string
  style?: CSSProperties
}

/**
 * Single accordion row for the FAQ section.
 * Semantic disclosure: a real <button> with aria-expanded/aria-controls,
 * and a labelled region for the answer. The answer animates open via a
 * grid-template-rows transition so no fixed heights are needed.
 */
export default function FAQItem({
  id,
  number,
  question,
  answer,
  open,
  onToggle,
  className = '',
  style,
}: FAQItemProps) {
  const buttonId = `${id}-button`
  const panelId = `${id}-panel`

  return (
    <li
      className={`rounded-card border bg-surface transition-colors duration-200 ${
        open ? 'border-accent/30' : 'border-line hover:border-line-strong'
      } ${className}`}
      style={style}
    >
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full items-center gap-4 rounded-card px-5 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:gap-5 sm:px-6"
        >
          <span
            aria-hidden="true"
            className={`font-mono text-xs tracking-[0.15em] transition-colors duration-200 ${
              open ? 'text-accent' : 'text-muted/60'
            }`}
          >
            {number}
          </span>
          <span className="flex-1 font-display text-base font-medium leading-snug tracking-tight text-foreground sm:text-lg">
            {question}
          </span>
          {/* Plus → minus indicator */}
          <span
            aria-hidden="true"
            className={`relative h-4 w-4 shrink-0 transition-colors duration-200 ${
              open ? 'text-accent' : 'text-muted group-hover:text-foreground'
            }`}
          >
            <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
            <span
              className={`absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current transition-transform duration-300 motion-reduce:transition-none ${
                open ? 'scale-y-0' : 'scale-y-100'
              }`}
            />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${
          open ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-3 px-5 pb-6 pl-[3.05rem] pr-6 text-sm leading-relaxed text-muted sm:pl-[3.6rem] sm:text-base">
            {answer.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </li>
  )
}
