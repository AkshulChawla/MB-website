import type { CSSProperties, ReactNode } from 'react'
import Card from './Card'

type DifferentiatorCardProps = {
  number: string
  title: string
  description: string
  icon: ReactNode
  className?: string
  style?: CSSProperties
}

/**
 * One "Why Market Blueprints" principle. A compact editorial card:
 * geometric icon + drafting-style number row, uppercase title, short copy.
 * Hover is driven by `group` on the root so the icon, number tick and
 * border brighten together with the card lift.
 */
export default function DifferentiatorCard({
  number,
  title,
  description,
  icon,
  className = '',
  style,
}: DifferentiatorCardProps) {
  return (
    <li className={`group ${className}`} style={style}>
      <Card className="h-full transition-all duration-200 group-hover:-translate-y-1 group-hover:border-accent/35">
        <div className="flex items-center justify-between gap-3">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line bg-surface-raised/60 text-accent/80 transition-colors duration-200 group-hover:border-accent/40 group-hover:text-accent"
          >
            {icon}
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
          <span className="flex items-center gap-2 font-mono text-sm font-medium text-muted/80 transition-colors duration-200 group-hover:text-accent">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rotate-45 border border-accent/50 transition-colors duration-200 group-hover:bg-accent/40"
            />
            {number}
          </span>
        </div>
        <h3 className="mt-5 text-base font-semibold uppercase tracking-[0.06em]">{title}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{description}</p>
      </Card>
    </li>
  )
}
