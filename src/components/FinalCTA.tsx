import { useEffect, useRef, useState } from 'react'
import Container from './Container'
import Button from './Button'
import BlueprintBackground from './BlueprintBackground'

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
      className="relative overflow-hidden border-t border-line"
    >
      {/* Drawing-sheet annotation, continuing the page numbering */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-8 hidden font-mono text-[10px] tracking-[0.2em] text-muted/40 md:block"
      >
        MB / FINAL CTA · 009
      </p>

      <Container className="relative">
        <div className="py-20 sm:py-24 lg:py-28">
          {/* Contained CTA panel */}
          <div
            className={`relative overflow-hidden rounded-card border border-line-strong bg-surface ${reveal(0).className}`}
          >
            {/* Blueprint grid, faded toward the panel edges */}
            <BlueprintBackground />

            {/* Restrained cyan glow rising from beneath the buttons */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-56"
              style={{
                background:
                  'radial-gradient(ellipse 55% 90% at 50% 100%, rgb(18 207 232 / 9%), transparent 70%)',
              }}
            />

            {/* Thin technical frame line inside the panel edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[10px] border border-line sm:inset-4"
            />

            {/* Geometric corner ticks — cyan, with a single gold accent top-right */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-3 sm:inset-4">
              <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-accent/40" />
              <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-gold/50" />
              <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-accent/40" />
              <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-accent/40" />
            </div>

            {/* Centered content */}
            <div className="relative mx-auto flex max-w-2xl flex-col items-center px-6 py-16 text-center sm:px-10 sm:py-20 lg:py-24">
              <p
                className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent ${reveal(80).className}`}
                style={reveal(80).style}
              >
                <span aria-hidden="true" className="h-px w-7 bg-gold/60" />
                Ready to Start?
                <span aria-hidden="true" className="h-px w-7 bg-gold/60" />
              </p>

              <h2
                id="final-cta-heading"
                className={`mt-5 text-3xl font-semibold sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1] ${reveal(160).className}`}
                style={reveal(160).style}
              >
                Build Your Trading <span className="text-accent">Blueprint.</span>
              </h2>

              <p
                className={`mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg ${reveal(240).className}`}
                style={reveal(240).style}
              >
                Start with the foundations, develop your process, and learn to approach the
                markets with greater structure and clarity.
              </p>

              {/* Swap the primary <a> for <Link to="/courses"> once React Router is connected */}
              <div
                className={`mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4 ${reveal(320).className}`}
                style={reveal(320).style}
              >
                <Button href="/courses" size="lg" className="w-full sm:w-auto">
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
                  Start With Free Education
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
