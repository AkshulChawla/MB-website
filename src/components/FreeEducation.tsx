import { useEffect, useRef, useState } from 'react'
import Container from './Container'
import SectionHeading from './SectionHeading'
import VideoCard from './VideoCard'
import Button from './Button'

const CHANNEL_URL = 'https://www.youtube.com/@MarketBlueprints'

/**
 * Real videos from the Market Blueprints YouTube channel. Verified metadata
 * (title, description, published date, …) can be added to each entry later
 * via the YouTube Data API — VideoCard already accepts those fields.
 */
const videos = [
  { id: 'LOsJ-vHgAIk', url: 'https://youtu.be/LOsJ-vHgAIk?si=3XPCY01uWKUIkF5I' },
  { id: 'q6X6gF8oS2M', url: 'https://youtu.be/q6X6gF8oS2M?si=yszEIGN71ootax1b' },
  { id: 'dxTNIsHtB4Y', url: 'https://youtu.be/dxTNIsHtB4Y?si=hxfMTPxcQOBv5lJr' },
]

/**
 * "Free Education" — homepage section directly below Featured Courses,
 * pointing visitors to the free lessons on the Market Blueprints YouTube
 * channel. Sits on a slightly raised surface to set it apart from the
 * courses section while staying in the same visual language.
 */
export default function FreeEducation() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const reveal = (delayMs: number) => ({
    className: inView ? 'animate-fade-up' : '',
    style: inView && delayMs > 0 ? { animationDelay: `${delayMs}ms` } : undefined,
  })

  return (
    <section
      ref={sectionRef}
      id="free-education"
      aria-labelledby="free-education-heading"
      className="relative overflow-hidden border-t border-line bg-ink"
    >
      <Container className="relative">
        <div className="py-20 sm:py-24 lg:py-28">
          <SectionHeading
            id="free-education-heading"
            eyebrow="Free Trading Education"
            title="Learn Before You Trade."
            description="Explore practical trading education on the Market Blueprints YouTube channel — from trading fundamentals and psychology to developing a structured approach to the markets."
            className={reveal(0).className}
          />

          <div className="relative mt-14 md:mt-16">
            <ul className="grid list-none grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((video, index) => (
                <li
                  key={video.id}
                  className={reveal(120 + index * 90).className}
                  style={reveal(120 + index * 90).style}
                >
                  <VideoCard
                    href={video.url}
                    external
                    thumbnailSrc={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                    thumbnailFallbackSrc={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                    thumbnailAlt="Thumbnail of a Market Blueprints trading lesson on YouTube"
                    label="Market Blueprints — YouTube"
                    actionText="Watch on YouTube"
                    ariaLabel="Watch Market Blueprints video on YouTube (opens in a new tab)"
                    className="h-full"
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* Channel CTA — intentionally secondary to the course CTA */}
          <div
            className={`mt-14 flex flex-col items-center gap-3 text-center md:mt-16 ${reveal(420).className}`}
            style={reveal(420).style}
          >
            <h3 className="text-lg font-semibold sm:text-xl">Explore More Free Education</h3>
            <p className="text-sm text-muted">
              More lessons. More market insights. More practical learning.
            </p>
            <Button
              href={CHANNEL_URL}
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit the Market Blueprints YouTube channel (opens in a new tab)"
              className="mt-3"
            >
              Visit YouTube Channel
              <span aria-hidden="true">↗</span>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
