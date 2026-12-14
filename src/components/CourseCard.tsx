import type { CSSProperties } from 'react'
import Badge from './Badge'
import type { CourseMotif } from '../data/courses'

type CourseCardProps = {
  /** Drafting-style index, e.g. "01". */
  number: string
  title: string
  description: string
  level: string
  topics: string[]
  motif: CourseMotif
  /** Primary introductory course — slightly stronger border emphasis. */
  featured?: boolean
  /** Future course-page route, e.g. /courses/trading-foundations. */
  href?: string
  className?: string
  style?: CSSProperties
}

/**
 * Small abstract blueprint motifs — one per course. Decorative only
 * (aria-hidden on the wrapper); they brighten slightly on card hover.
 */
function Motif({ motif }: { motif: CourseMotif }) {
  const common = {
    stroke: 'currentColor',
    strokeWidth: 1.5,
    fill: 'none' as const,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }

  if (motif === 'structure') {
    // Market structure: stepped price path over a dashed reference level
    return (
      <svg viewBox="0 0 96 44" className="h-10 w-24">
        <path d="M4 34 H92" {...common} strokeDasharray="2.5 5" opacity={0.35} />
        <path d="M4 36 L26 22 L42 29 L66 10 L80 17 L92 6" {...common} />
        <rect x="23" y="19" width="6" height="6" {...common} />
        <rect x="63" y="7" width="6" height="6" {...common} />
      </svg>
    )
  }

  if (motif === 'balance') {
    // Decision path: one route, two outcomes held in balance
    return (
      <svg viewBox="0 0 96 44" className="h-10 w-24">
        <path d="M6 22 H42" {...common} />
        <path d="M42 22 L68 8 H86" {...common} opacity={0.4} />
        <path d="M42 22 L68 36 H86" {...common} />
        <rect x="39" y="19" width="6" height="6" transform="rotate(45 42 22)" {...common} />
        <circle cx="89" cy="8" r="2.5" {...common} opacity={0.4} />
        <circle cx="89" cy="36" r="2.5" {...common} />
      </svg>
    )
  }

  // Risk grid: structured frame with a measured diagonal
  return (
    <svg viewBox="0 0 96 44" className="h-10 w-24">
      <rect x="22" y="5" width="52" height="34" {...common} />
      <path d="M22 16.3 H74 M22 27.6 H74 M39.3 5 V39 M56.6 5 V39" {...common} opacity={0.4} />
      <path d="M22 39 L74 5" {...common} strokeDasharray="3 4" />
      <rect x="53.6" y="13.3" width="6" height="6" fill="currentColor" stroke="none" />
    </svg>
  )
}

/**
 * Featured course card: number + level, blueprint motif, title, topics,
 * and an "Explore Course" action. Deliberately typography-driven — no
 * prices, ratings, or stats until real course data exists.
 *
 * Rendered as a plain <article> instead of the shared Card so the
 * featured variant can swap the base border color without utility
 * conflicts.
 */
export default function CourseCard({
  number,
  title,
  description,
  level,
  topics,
  motif,
  featured = false,
  href = '#', // swap for <Link to={href}> when React Router is added
  className = '',
  style,
}: CourseCardProps) {
  const border = featured
    ? 'border-accent/25 hover:border-accent/50'
    : 'border-line hover:border-accent/35'

  return (
    <article
      style={style}
      className={`group relative flex h-full flex-col rounded-card border bg-surface p-6 transition-all duration-200 hover:-translate-y-1 sm:p-7 ${border} ${className}`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`font-mono text-sm font-medium transition-colors duration-200 ${
            featured ? 'text-gold/80 group-hover:text-gold' : 'text-accent/70 group-hover:text-accent'
          }`}
        >
          {number}
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
        <Badge tone="accent">{level}</Badge>
      </div>

      <div
        aria-hidden="true"
        className="mt-6 text-accent/45 transition-colors duration-300 group-hover:text-accent/75"
      >
        <Motif motif={motif} />
      </div>

      <h3 className="mt-5 text-xl font-semibold">{title}</h3>
      <p className="mt-2.5 text-sm leading-relaxed text-muted">{description}</p>

      <ul className="mt-6 flex list-none flex-wrap gap-x-4 gap-y-2.5 border-t border-line pt-4">
        {topics.map((topic) => (
          <li
            key={topic}
            className="flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-muted"
          >
            <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 border border-accent/50" />
            {topic}
          </li>
        ))}
      </ul>

      <a
        href={href}
        aria-label={`Explore course: ${title}`}
        className="mt-auto inline-flex items-center gap-2 self-start pt-7 text-sm font-medium text-accent transition-colors duration-200 hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        Explore Course
        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      </a>
    </article>
  )
}
