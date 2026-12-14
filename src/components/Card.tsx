import type { ReactNode } from 'react'

type CardProps = {
  children: ReactNode
  interactive?: boolean
  className?: string
}

/** Dark surface panel. Set `interactive` for hover border + lift on clickable cards. */
export default function Card({ children, interactive = false, className = '' }: CardProps) {
  const hover = interactive
    ? 'transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/35'
    : ''

  return (
    <div className={`rounded-card border border-line bg-surface p-6 ${hover} ${className}`}>
      {children}
    </div>
  )
}
