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

/** Standard section intro: gold eyebrow, heading, and supporting copy. */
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
    <div className={`flex max-w-2xl flex-col gap-4 ${alignment} ${align === 'center' ? 'mx-auto' : ''} ${className}`}>
      {eyebrow && (
        <span className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
          <span aria-hidden="true" className="h-px w-6 bg-gold/80" />
          {eyebrow}
          {align === 'center' && <span aria-hidden="true" className="h-px w-6 bg-gold/80" />}
        </span>
      )}
      <h2 id={id} className="text-[1.75rem] font-semibold leading-[1.15] sm:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>
      {description && (
        <p className="max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">{description}</p>
      )}
    </div>
  )
}
