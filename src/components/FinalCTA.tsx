import { useEffect, useRef, useState } from 'react'
import Container from './Container'
import Button from './Button'

const CHANNEL_URL = 'https://www.youtube.com/@MarketBlueprints'

/**
 * "Final CTA" — the last conversion moment on the homepage, directly below
 * the FAQ and above the Footer. A contained blueprint-style panel with one
 * clear next step: explore the courses (or start with free education).
 */
export default function FinalCTA() {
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
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden border-t border-line bg-ink"
    >
      <Container className="relative">
        <div className="py-20 sm:py-24 lg:py-28">
          <div className={`relative overflow-hidden rounded-card border border-line bg-surface ${reveal(0).className}`}>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
              style={{
                background:
                  'radial-gradient(ellipse 50% 100% at 50% 120%, rgb(255 215 0 / 10%), transparent 70%)',
              }}
            />

            <div className="relative mx-auto flex max-w-2xl flex-col items-center px-6 py-16 text-center sm:px-10 sm:py-20 lg:py-24">
              <p
                className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold ${reveal(80).className}`}
                style={reveal(80).style}
              >
                <span aria-hidden="true" className="h-px w-6 bg-gold/80" />
                Ready to start
                <span aria-hidden="true" className="h-px w-6 bg-gold/80" />
              </p>

              <h2
                id="final-cta-heading"
                className={`mt-5 text-3xl font-semibold sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] ${reveal(160).className}`}
                style={reveal(160).style}
              >
                Start with structure.
                <span className="text-accent"> Stay with the process.</span>
              </h2>

              <p
                className={`mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg ${reveal(240).className}`}
                style={reveal(240).style}
              >
                Begin with the live course, or use the free lessons to see how Market Blueprints
                teaches before you enrol.
              </p>

              <div
                className={`mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row ${reveal(320).className}`}
                style={reveal(320).style}
              >
                <Button href="/#courses" size="lg" className="w-full sm:w-auto">
                  Explore Courses
                </Button>
                <Button
                  href={CHANNEL_URL}
                  variant="secondary"
                  size="lg"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Start with free education on the Market Blueprints YouTube channel (opens in a new tab)"
                  className="w-full sm:w-auto"
                >
                  Start with free lessons
                  <span aria-hidden="true">↗</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
