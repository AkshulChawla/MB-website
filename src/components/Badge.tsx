import type { ReactNode } from 'react'

type BadgeProps = {
  children: ReactNode
  tone?: 'neutral' | 'accent' | 'gold'
  className?: string
}

const tones = {
  neutral: 'border-line text-muted',
  accent: 'border-accent/30 bg-accent/10 text-accent',
  gold: 'border-gold/30 bg-gold/10 text-gold',
}

export default function Badge({ children, tone = 'neutral', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
