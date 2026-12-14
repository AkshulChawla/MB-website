import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
  /** Optional id on the h2, so sections can use aria-labelledby. */
  id?: string
}

/** Standard section intro: optional eyebrow label, heading and supporting copy. */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
  id,
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment} ${align === 'center' ? 'mx-auto' : ''} ${className}`}>
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          {eyebrow}
        </span>
      )}
      <h2 id={id} className="text-2xl font-semibold sm:text-3xl lg:text-4xl">{title}</h2>
      {description && <p className="text-base leading-relaxed text-muted">{description}</p>}
    </div>
  )
}
