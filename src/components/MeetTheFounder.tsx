import { useEffect, useRef, useState } from 'react'
import Container from './Container'
import SectionHeading from './SectionHeading'
import founderPhoto from '../assets/akshul-chawla.png'

/** Founder photograph. Set to null to fall back to the blueprint placeholder. */
const FOUNDER_IMAGE: string | null = founderPhoto

const FOUNDER_NAME = 'Akshul Chawla'
const FOUNDER_ROLE = 'Founder, Market Blueprints'

const CTA_LABEL = 'Explore the Learning Path'
/** Future Courses page route — plain anchor for now, no router dependency. */
const CTA_HREF = '/courses'

/** Same link-as-button style used by the other homepage sections. */
const ctaClasses =
  'inline-flex h-11 items-center justify-center gap-2 rounded-btn border border-line-strong ' +
  'bg-surface px-5 text-sm font-medium text-foreground transition-colors duration-200 ' +
  'hover:border-accent/40 hover:bg-surface-raised focus-visible:outline-2 ' +
  'focus-visible:outline-offset-2 focus-visible:outline-accent'

/**
 * Blueprint-style stand-in rendered until the real founder photograph is
 * provided. Deliberately abstract — a drafting-sheet portrait frame, not a
 * generated likeness.
 */
function FounderPlaceholder() {
  return (
    <div
      role="img"
      aria-label="Placeholder for a portrait of Akshul Chawla, founder of Market Blueprints"
      className="relative aspect-[4/5] w-full overflow-hidden rounded-card border border-line bg-surface"
    >
      {/* Faint drafting grid */}
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full text-line" fill="none">
        <defs>
          <pattern id="founder-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0v28" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#founder-grid)" />
      </svg>

      {/* Abstract portrait outline in the blueprint language */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 250"
        fill="none"
        className="absolute inset-0 m-auto h-3/5 w-auto text-accent/25"
      >
        <circle cx="100" cy="85" r="34" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M40 210c0-33 27-56 60-56s60 23 60 56"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M100 41v-14M100 133v10M58 85H44M156 85h-14" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="85" r="46" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 5" />
      </svg>

      {/* Frame ticks + sheet annotation */}
      <span aria-hidden="true" className="absolute left-3 top-3 h-4 w-4 border-l border-t border-accent/30" />
      <span aria-hidden="true" className="absolute right-3 top-3 h-4 w-4 border-r border-t border-accent/30" />
      <span aria-hidden="true" className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-accent/30" />
      <span aria-hidden="true" className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-accent/30" />
      <p
        aria-hidden="true"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.2em] text-muted/50"
      >
        PORTRAIT · MB-06
      </p>
    </div>
  )
}

/**
 * "Meet the Founder" — homepage section below Why Market Blueprints.
 * Two-column editorial layout on desktop: founder image on the left,
 * introduction, mission, time-saving message, philosophy quote, and CTA
 * on the right. On mobile the image slots in after the introduction.
 */
export default function MeetTheFounder() {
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
      id="meet-the-founder"
      aria-labelledby="meet-the-founder-heading"
      className="relative overflow-hidden border-t border-line bg-surface/40"
    >
      {/* Drafting hairline on the left — alternates with the previous section's right-edge detail */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden lg:block">
        <div className="absolute inset-y-16 left-5 w-px bg-line" />
        <div className="absolute left-[17px] top-1/4 h-10 w-[3px] rounded-full bg-gold/40" />
      </div>

      {/* Drawing-sheet annotation, continuing the page numbering */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-8 hidden font-mono text-[10px] tracking-[0.2em] text-muted/40 md:block"
      >
        MB / MEET THE FOUNDER · 006
      </p>

      <Container className="relative">
        <div className="py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[42fr_58fr] lg:gap-x-16 lg:gap-y-10 xl:gap-x-20">
            {/* Introduction — first on mobile, top of the right column on desktop */}
            <div className="lg:col-start-2 lg:row-start-1">
              <SectionHeading
                id="meet-the-founder-heading"
                eyebrow="Meet the Founder"
                title={
                  <>
                    Helping Beginners
                    <br />
                    Find Clarity in the Markets.
                  </>
                }
                className={reveal(0).className}
              />
              <div
                className={`mt-6 flex max-w-2xl flex-col gap-4 text-base leading-relaxed text-muted ${reveal(80).className}`}
                style={reveal(80).style}
              >
                <p>
                  I&rsquo;m Akshul Chawla, founder of Market Blueprints.
                </p>
                <p>
                  I created Market Blueprints to build a community where beginner traders can ask
                  real questions, challenge what they see online, and learn through a more
                  structured approach to trading.
                </p>
                <p>
                  There is already an enormous amount of trading content available on social media.
                  The challenge isn&rsquo;t finding information — it&rsquo;s knowing what actually
                  matters.
                </p>
                <p>
                  Market Blueprints is built around helping beginners focus on the process, not the
                  promise of making money.
                </p>
              </div>
            </div>

            {/* Founder image — second on mobile, left column on desktop */}
            <div
              className={`mx-auto w-full max-w-[400px] lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:max-w-none lg:self-start ${reveal(140).className}`}
              style={reveal(140).style}
            >
              <div className="lg:sticky lg:top-24">
                {FOUNDER_IMAGE ? (
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-card border border-line bg-surface">
                    {/* Zoomed crop keeps the face as the focal point instead of the photo's headroom */}
                    <img
                      src={FOUNDER_IMAGE}
                      alt={`${FOUNDER_NAME}, founder of Market Blueprints`}
                      className="h-full w-full scale-[1.3] object-cover object-top origin-[48%_28%]"
                    />
                    {/* Navy vignette blends the photo's black background into the site surface */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        boxShadow: 'inset 0 0 56px 20px rgb(11 16 40 / 85%)',
                        background:
                          'linear-gradient(to top, rgb(11 16 40 / 75%), transparent 22%)',
                      }}
                    />
                    {/* Blueprint frame ticks, matching the rest of the design system */}
                    <span aria-hidden="true" className="absolute left-3 top-3 h-4 w-4 border-l border-t border-accent/30" />
                    <span aria-hidden="true" className="absolute right-3 top-3 h-4 w-4 border-r border-t border-accent/30" />
                    <span aria-hidden="true" className="absolute bottom-3 left-3 h-4 w-4 border-b border-l border-accent/30" />
                    <span aria-hidden="true" className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-accent/30" />
                  </div>
                ) : (
                  <FounderPlaceholder />
                )}
                <div className="mt-5 flex items-baseline justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-semibold text-foreground">{FOUNDER_NAME}</p>
                    <p className="mt-0.5 text-sm text-muted">{FOUNDER_ROLE}</p>
                  </div>
                  <span aria-hidden="true" className="hidden h-px flex-1 bg-line sm:block" />
                </div>
              </div>
            </div>

            {/* Mission, time-saving message, philosophy, community line, CTA */}
            <div className="flex max-w-2xl flex-col lg:col-start-2 lg:row-start-2">
              <div className={reveal(200).className} style={reveal(200).style}>
                <h3 className="text-lg font-semibold sm:text-xl">Why Market Blueprints Exists</h3>
                <div className="mt-4 flex flex-col gap-4 text-base leading-relaxed text-muted">
                  <p>
                    Beginners today have access to more trading information than ever before. But
                    more information doesn&rsquo;t necessarily mean better understanding.
                  </p>
                  <p>
                    Social media is filled with strategies, signals, predictions, shortcuts, and
                    conflicting opinions. For someone starting out, separating useful knowledge from
                    noise can take years.
                  </p>
                  <p>
                    I want Market Blueprints to be a place where beginners can ask the questions they
                    actually have, understand the reasoning behind trading decisions, and develop a
                    process they can eventually call their own.
                  </p>
                  <p>
                    The goal isn&rsquo;t to tell you what trade to take. The goal is to help you
                    understand why a trade might make sense, how to manage its risk, and how to
                    approach the market with greater clarity and discipline.
                  </p>
                </div>
              </div>

              {/* Time-saving message — highlighted panel */}
              <div
                className={`relative mt-10 rounded-card border border-line bg-surface p-6 sm:p-7 ${reveal(280).className}`}
                style={reveal(280).style}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-5 left-0 w-[3px] rounded-full bg-accent/50"
                />
                <h3 className="text-lg font-semibold sm:text-xl">
                  Don&rsquo;t Spend Years Learning What Matters.
                </h3>
                <div className="mt-3 flex flex-col gap-3 text-base leading-relaxed text-muted">
                  <p>
                    You shouldn&rsquo;t have to spend the next 3&ndash;4 years jumping from one
                    strategy to another just to understand the fundamentals of how trading really
                    works.
                  </p>
                  <p>
                    We want to help you cut through the noise, understand the foundations earlier,
                    and spend your time developing the skills that actually matter.
                  </p>
                </div>
              </div>

              {/* Core philosophy — framed drafting-sheet statement */}
              <figure
                className={`relative mt-10 py-6 pl-7 ${reveal(360).className}`}
                style={reveal(360).style}
              >
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-accent/40" />
                <span aria-hidden="true" className="absolute left-0 top-0 h-px w-6 bg-accent/40" />
                <span aria-hidden="true" className="absolute bottom-0 left-0 h-px w-6 bg-accent/40" />
                <blockquote className="font-display text-2xl font-medium leading-snug tracking-tight text-foreground sm:text-[1.75rem]">
                  Focus on the process.
                  <br />
                  <span className="text-accent">The money comes later.</span>
                </blockquote>
              </figure>

              {/* Community line */}
              <p
                className={`mt-8 text-sm text-muted/80 ${reveal(420).className}`}
                style={reveal(420).style}
              >
                Learn together. Ask better questions. Build a better process.
              </p>

              <div className={`mt-8 ${reveal(480).className}`} style={reveal(480).style}>
                <a href={CTA_HREF} className={ctaClasses}>
                  {CTA_LABEL}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
