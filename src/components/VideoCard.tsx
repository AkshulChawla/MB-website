import type { SyntheticEvent } from 'react'
import Card from './Card'

type VideoCardProps = {
  href?: string
  /** Opens the link in a new tab with rel="noopener noreferrer". */
  external?: boolean
  thumbnailSrc?: string
  /** Swapped in via onError if the primary thumbnail fails to load. */
  thumbnailFallbackSrc?: string
  thumbnailAlt?: string
  /**
   * Verified video title. Leave unset until real metadata (e.g. from the
   * YouTube Data API) is available — never pass an invented title.
   */
  title?: string
  duration?: string
  topic?: string
  /** Neutral label shown in the content area when no verified title exists. */
  label?: string
  /** Trailing action text, e.g. "Watch on YouTube". */
  actionText?: string
  ariaLabel?: string
  className?: string
}

function PlayIcon() {
  return (
    <svg width="12" height="14" viewBox="0 0 12 14" fill="none" aria-hidden="true">
      <path
        d="M11 6.13a1 1 0 0 1 0 1.74L2.5 12.8A1 1 0 0 1 1 11.93V2.07A1 1 0 0 1 2.5 1.2L11 6.13Z"
        fill="currentColor"
      />
    </svg>
  )
}

/**
 * Free-education / YouTube video preview card. Structured so verified
 * metadata (title, duration, topic) can be plugged in later without
 * changing the layout.
 */
export default function VideoCard({
  href = '#',
  external = false,
  thumbnailSrc,
  thumbnailFallbackSrc,
  thumbnailAlt = '',
  title,
  duration,
  topic,
  label,
  actionText,
  ariaLabel,
  className = '',
}: VideoCardProps) {
  const handleThumbnailError = (event: SyntheticEvent<HTMLImageElement>) => {
    const img = event.currentTarget
    if (thumbnailFallbackSrc && !img.src.endsWith(thumbnailFallbackSrc)) {
      img.src = thumbnailFallbackSrc
    }
  }

  return (
    <a
      href={href}
      className={`group block rounded-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${className}`}
      aria-label={ariaLabel}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <Card interactive className="flex h-full flex-col gap-4 p-4">
        <div className="relative aspect-video overflow-hidden rounded-[10px] border border-line bg-navy">
          {thumbnailSrc ? (
            <img
              src={thumbnailSrc}
              alt={thumbnailAlt}
              loading="lazy"
              onError={handleThumbnailError}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="h-full w-full" />
          )}

          {/* Circular play button overlay — cyan, brightens on hover */}
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/40 bg-navy/75 pl-0.5 text-accent backdrop-blur-sm transition-all duration-200 group-hover:border-accent/80 group-hover:bg-navy/90 group-hover:text-accent-strong group-hover:shadow-glow">
              <PlayIcon />
            </span>
          </span>

          {duration && (
            <span className="absolute bottom-2 right-2 rounded-md bg-navy/85 px-1.5 py-0.5 text-[11px] font-medium text-foreground">
              {duration}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col">
          {topic && (
            <span className="text-xs font-medium uppercase tracking-[0.12em] text-muted">
              {topic}
            </span>
          )}
          {title && <h3 className="mt-1.5 text-base font-semibold leading-snug">{title}</h3>}
          {label && (
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              {label}
            </span>
          )}
          {actionText && (
            <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-200 group-hover:text-accent">
              {actionText}
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                ↗
              </span>
            </span>
          )}
        </div>
      </Card>
    </a>
  )
}
